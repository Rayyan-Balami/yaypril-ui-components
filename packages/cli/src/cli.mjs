#!/usr/bin/env node
/** yaypril: set a project up with the theme, and add components to it. */
import { readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { parseArgs } from "node:util";
import { addAgents } from "./agents.mjs";
import { changes, lines } from "./diff.mjs";
import { DEFAULT_REGISTRY, DOCS } from "./links.mjs";
import { pick } from "./pick.mjs";
import {
  addAlias,
  addTailwind,
  assertInstalled,
  hasAlias,
  hasReactAlias,
  hasTailwind,
  install,
  packageManager,
  readProject,
  runner,
} from "./project.mjs";
import { copyText, prompts, promptUrl } from "./prompt.mjs";
import { collect, index, only, packagesOf, write } from "./registry.mjs";
import { addStarter, isEmpty, STARTER } from "./starter.mjs";

const HELP = `yaypril: add UI components to your project

  init              set the project up, once: theme, Tailwind, the @/ alias and AGENTS.md,
                    and a first page when the project is still empty
  add [name...]     add components; with no name, choose from a list
                      Astro: copies the files and installs the packages they need
                      React: the same, one file per component; a component without a
                      React version yet comes as a prompt, as below
                      Vue, Angular, Svelte, Solid: copies a prompt for your coding
                      agent, or prints it when the agent runs this itself
  diff [name...]    compare your copy with the latest; with no name, list what differs
  list              every component
  view <name...>    print a component's files, without writing anything

  --overwrite                 add: replace your copy of the components you name
  --no-agents                 init: leave AGENTS.md alone
  --no-starter                init: do not make a first page
  --registry <url or folder>  read components from somewhere else
  --help, --version`;

/** A file of the project's source folder, as seen from the project. */
const shown = (project, path) =>
  relative(project, join(readProject(project).src, path)).replaceAll("\\", "/");

const report = (project, { added, updated, kept }) => {
  for (const path of added) console.log(`  added    ${shown(project, path)}`);
  for (const path of updated) console.log(`  updated  ${shown(project, path)}`);
  for (const path of kept) console.log(`  kept     ${shown(project, path)}`);
  if (kept.length)
    console.log(
      "Kept files differ from the registry. To replace one, add its component by name with --overwrite.",
    );
  if (!added.length && !updated.length && !kept.length)
    console.log("Already up to date.");
};

/** Everything the names need, checked, before the project is touched. */
async function fetchItems(registry, names) {
  const items = await collect(registry, names);
  return { items, packages: packagesOf(items) };
}

function copy(project, { items, packages }, overwrite = []) {
  report(project, write(items, readProject(project).src, { overwrite }));
  install(project, packages);
}

function tellAgents(project) {
  const done = addAgents(project);
  if (done === "kept")
    console.warn(
      "Note: AGENTS.md has only one of the two yaypril markers, so it was left alone.",
    );
  else if (done) console.log(`  ${done.padEnd(8)} AGENTS.md`);
}

/** The components of a registry, without the helpers they share. */
const components = async (registry) =>
  (await index(registry)).filter((item) => item.description);

/** The React versions in a registry. */
const reactOf = (registry) => `${registry.replace(/\/$/, "")}/react`;
const reactNames = async (registry) =>
  new Set((await index(reactOf(registry))).map((item) => item.name));

/** Which of the project's files are not the latest ones, or with names, what differs in them. */
async function compare(project, registry, names) {
  const { astro, react, src } = readProject(project);
  if (react) {
    await collect(registry, names);
    const ready = await reactNames(registry);
    const without = names.filter((name) => !ready.has(name));
    if (without.length)
      throw new Error(
        `No React version of ${without.join(", ")} yet, so there is no copy to compare.`,
      );
    registry = reactOf(registry);
  } else if (!astro) {
    if (names.some((name) => name !== "theme"))
      throw new Error(
        "Your agent rebuilt the components for this framework, so there is no copy to compare. For the theme: yaypril diff theme",
      );
    names = ["theme"];
  }
  const all = (await index(registry)).map((item) => item.name);
  // Asked by name first, so a wrong one is named before anything is printed.
  if (names.length) await collect(registry, names);
  const items = await only(registry, names.length ? names : all);
  const found = items
    .map((item) => ({ name: item.name, files: changes(item, src) }))
    .filter(({ files }) => files);
  for (const name of names)
    if (!found.some((item) => item.name === name))
      console.log(`${name} is not in this project.`);
  const differing = found.filter(({ files }) => files.length);
  if (!names.length) {
    for (const { name, files } of differing)
      console.log(
        `${name.padEnd(16)}${files.map(({ path }) => path.split("/").at(-1)).join(", ")}`,
      );
    console.log(
      !found.length
        ? "None of the components are in this project."
        : differing.length
          ? `\nTo see the lines: ${runner(project)} yaypril@latest diff ${differing[0].name}`
          : "Everything is the same as the latest.",
    );
    return;
  }
  for (const { name, files } of found) {
    if (!files.length) console.log(`${name} is the same as the latest.`);
    for (const { path, mine, latest } of files) {
      console.log(
        `\n${shown(project, path)}${mine ? "" : " (you do not have this file)"}`,
      );
      if (mine) console.log(lines(mine, latest).join("\n"));
    }
  }
  if (differing.length)
    console.log(
      "\n- is only in your copy, + only in the latest. Your own edits show as - too.",
    );
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    allowNegative: true,
    options: {
      overwrite: { type: "boolean", default: false },
      agents: { type: "boolean", default: true },
      starter: { type: "boolean", default: true },
      registry: { type: "string", default: DEFAULT_REGISTRY },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
  const [command, ...names] = positionals;
  const { overwrite, agents, starter, registry } = values;
  const project = process.cwd();

  if (values.version) {
    const pkg = new URL("../package.json", import.meta.url);
    return console.log(JSON.parse(readFileSync(pkg, "utf8")).version);
  }
  if (values.help || !command) return console.log(HELP);

  if (command === "list") {
    for (const { name, description } of await components(registry))
      console.log(`${name.padEnd(16)}${description}`);
    return;
  }
  if (command === "view") {
    if (!names.length) throw new Error("Which component? yaypril view button");
    for (const item of await collect(registry, names)) {
      if (!names.includes(item.name)) continue;
      console.log(`# ${item.name}`);
      console.log(
        `needs: ${item.registryDependencies.join(", ") || "nothing"}`,
      );
      console.log(
        `packages: ${Object.keys(item.dependencies).join(", ") || "none"}`,
      );
      for (const file of item.files)
        console.log(`\n--- src/${file.path} ---\n${file.content}`);
    }
    return;
  }
  if (command === "diff") return compare(project, registry, names);
  if (command === "init") {
    const { astro, react, installed } = readProject(project);
    if (react) {
      copy(project, await fetchItems(reactOf(registry), ["theme", "utils"]));
      if (agents) tellAgents(project);
      console.log(`
Done. Import the styles once, where your app imports its CSS now, in place of that file:

  import "@/styles/globals.css";

In Next.js that is app/layout.tsx, in Vite src/main.tsx. It already imports Tailwind and the fonts.
Tailwind itself has to be set up in your build: https://tailwindcss.com/docs/installation`);
      if (!hasReactAlias(project))
        console.log(`
The components import from "@/". Add it to the "compilerOptions" of your tsconfig:

  "paths": { "@/*": ["${shown(project, "*") === "*" ? "./*" : "./src/*"}"] }${
    installed.vite
      ? `

and to vite.config.ts:

  resolve: { tsconfigPaths: true }`
      : ""
  }`);
      console.log(
        `\nTo add a component: ${runner(project)} yaypril@latest add button`,
      );
      return;
    }
    if (!astro) {
      copy(project, await fetchItems(registry, ["theme"]));
      if (agents) tellAgents(project);
      console.log(`
Done. Import src/styles/globals.css once, in place of any other Tailwind import.
Tailwind itself has to be set up in your build: https://tailwindcss.com/docs/installation

To add a component: ${runner(project)} yaypril@latest add button
It gives you a prompt for your coding agent, or the agent can run it itself.`);
      return;
    }
    assertInstalled(project);
    // Read the registry first, so a failure there leaves the project as it was.
    const empty = starter && isEmpty(project);
    const wanted = await fetchItems(registry, [
      "theme",
      "utils",
      ...(empty ? STARTER : []),
    ]);
    addTailwind(project);
    const todo = addAlias(project);
    // Never overwrites: a theme you have edited stays yours.
    copy(project, wanted);
    if (empty) {
      addStarter(project);
      console.log(
        "  added    src/layouts/Layout.astro\n  updated  src/pages/index.astro",
      );
    }
    if (agents) tellAgents(project);
    const manager = packageManager(project);
    console.log(
      empty
        ? `
Done. To see your first page: ${manager === "pnpm" || manager === "yarn" ? manager : `${manager} run`} dev`
        : `
Done. Import the styles once, in your layout:

  import "@/styles/globals.css";

It already imports Tailwind and the fonts.`,
    );
    console.log(`To add components: ${runner(project)} yaypril@latest add`);
    if (todo) console.log(`\n${todo}`);
    return;
  }
  if (command === "add") {
    const { astro, react, framework } = readProject(project);
    if (!framework)
      throw new Error(
        `No framework we know in package.json. The components are for Astro, React, Vue, Angular, Svelte and Solid: ${DOCS}`,
      );
    if (!names.length) {
      // A script or an agent has no keyboard to choose with.
      if (!process.stdin.isTTY || !process.stdout.isTTY)
        throw new Error("Which component? yaypril add button");
      names.push(...(await pick(await components(registry))));
      if (!names.length) return console.log("Nothing was added.");
    }
    const wanted = await fetchItems(registry, names);
    if (react) {
      const ready = await reactNames(registry);
      const native = names.filter((name) => ready.has(name));
      if (native.length)
        copy(
          project,
          await fetchItems(reactOf(registry), native),
          overwrite ? native : [],
        );
      names.splice(0, Infinity, ...names.filter((name) => !ready.has(name)));
      if (!names.length) return;
      console.log(`No React version of ${names.join(", ")} yet.`);
    }
    if (!astro) {
      const helper = wanted.items.find(
        (item) => names.includes(item.name) && !item.description,
      );
      if (helper)
        throw new Error(
          `${helper.name} is not a component. The theme comes with "yaypril init".`,
        );
      const text = await prompts(names, framework.id);
      // An agent that runs this reads what is printed. A person has somewhere to paste it.
      if (process.stdout.isTTY && copyText(text))
        console.log(`Copied a prompt that adds ${names.join(", ")} to this ${framework.label} project.
Paste it into your coding agent, such as Claude Code, Cursor or Codex.

If you are the agent, follow the steps here:
${names.map((name) => `  ${promptUrl(name, framework.id)}`).join("\n")}`);
      else console.log(text);
      return;
    }
    copy(project, wanted, overwrite ? names : []);
    if (!hasTailwind(project) || !hasAlias(project))
      console.warn(
        'Note: Tailwind or the "@/*" alias is not set up here. Run "yaypril init".',
      );
    return;
  }
  throw new Error(`Unknown command "${command}".\n\n${HELP}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
