#!/usr/bin/env node
/** yaypril: set a project up with the theme, and add components to it. */
import { existsSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import { addAgents } from "./agents.mjs";
import { changes, lines } from "./diff.mjs";
import { DEFAULT_REGISTRY, DOCS } from "./links.mjs";
import { confirm, pick } from "./pick.mjs";
import {
  addAlias,
  addTailwind,
  assertInstalled,
  hasAlias,
  hasTailwind,
  home,
  install,
  isShadcn,
  isWorkspace,
  packageManager,
  readProject,
  runner,
  shadcn,
} from "./project.mjs";
import { copyText, prompts, promptUrl } from "./prompt.mjs";
import { collect, fit, index, only, packagesOf, write } from "./registry.mjs";
import { addStarter, isEmpty, STARTER } from "./starter.mjs";

const HELP = `yaypril: add UI components and hooks to your project

  init              set the project up, once: theme, Tailwind, the @/ alias and AGENTS.md,
                    and a first page when the project is still empty
  add [name...]     add components and hooks; with no name, choose from a list
                      React: copies one file per component and installs its packages
                      Astro: the same, with a folder of .astro files per component
                      Vue, Angular, Svelte, Solid: copies a prompt for your coding
                      agent, or prints it when the agent runs this itself
  diff [name...]    compare your copy with the latest; with no name, list what differs
  list              every component and hook
  view <name...>    print the files of one, without writing anything

  -a, --all                   add: every component and hook
  -o, --overwrite             add: replace your copy of the components you name, without asking
  --no-agents                 init: leave AGENTS.md alone
  --no-starter                init: do not make a first page
  -c, --cwd <folder>          work in another folder, such as one app of a monorepo
  --registry <url or folder>  read components from somewhere else
  --help, --version`;

const report = (at, { added, updated, kept }) => {
  for (const path of added) console.log(`  added    ${at}${path}`);
  for (const path of updated) console.log(`  updated  ${at}${path}`);
  for (const path of kept) console.log(`  kept     ${at}${path}`);
  if (kept.length)
    console.log(
      "Kept files differ from the registry. To replace one, add its component by name. In a script, also pass --overwrite.",
    );
  if (!added.length && !updated.length && !kept.length)
    console.log("Already up to date.");
};

/** Everything the names need, checked, before the project is touched. */
async function fetchItems(project, registry, names) {
  const items = await collect(registry, names);
  return {
    items: fit(items, readProject(project).prefix),
    packages: packagesOf(items),
  };
}

function copy(project, { items, packages }, overwrite = []) {
  const { at, src } = readProject(project);
  const result = write(items, src, { overwrite });
  report(at, result);
  install(project, packages);
  return result;
}

/** The named items to replace: all with --overwrite, else those the person says yes to. */
async function toReplace(project, { items }, names, overwrite) {
  if (overwrite) return names;
  // A script or an agent cannot answer, so what is there stays.
  if (!process.stdin.isTTY || !process.stdout.isTTY) return [];
  const { src } = readProject(project);
  const replace = [];
  for (const item of items) {
    if (!names.includes(item.name)) continue;
    if (!changes(item, src)?.some(({ mine }) => mine)) continue;
    if (
      await confirm(
        `${item.name} already exists. Would you like to overwrite it?`,
      )
    )
      replace.push(item.name);
  }
  return replace;
}

const STYLES = "styles/globals.css";

/** What is left to do by hand in a React project, once the files are in. */
function reactSteps(project, { items }, { added, kept }) {
  const { at, src, aliased, installed, prefix } = readProject(project);
  if (
    kept.includes(STYLES) &&
    !readFileSync(join(src, STYLES), "utf8").includes("./theme.css")
  )
    console.log(`
You already had ${at}${STYLES}, so it was kept. Put this at its top, in place of its Tailwind import:

${items
  .flatMap(({ files }) => files)
  .find(({ path }) => path === STYLES)
  .content.trim()}`);
  else if (added.includes(STYLES))
    console.log(`
Import the styles once, where your app imports its CSS now, in place of that file:

  import "${prefix ?? "<this package>/"}${STYLES}";

It already imports Tailwind and the fonts. Move what you still need from the old file into it, below the imports.
Tailwind itself has to be set up in your build: https://tailwindcss.com/docs/installation`);
  if (!aliased && prefix)
    console.log(`
The components import from "@/". Add it to the "compilerOptions" of your tsconfig:

  "paths": { "@/*": ["./${at}*"] }${
    installed.vite
      ? `

and to vite.config.ts, with fileURLToPath from "node:url":

  resolve: { alias: { "@": fileURLToPath(new URL("./${at.slice(0, -1)}", import.meta.url)) } }`
      : ""
  }`);
}

function tellAgents(project) {
  const done = addAgents(project);
  if (done === "kept")
    console.warn(
      "Note: AGENTS.md has only one of the two yaypril markers, so it was left alone.",
    );
  else if (done) console.log(`  ${done.padEnd(8)} AGENTS.md`);
}

/** The components and hooks of a registry, without the helpers they share. */
const components = async (registry) =>
  (await index(registry)).filter((item) => item.description);

/** Where a registry keeps its React files. */
const reactOf = (registry) => `${registry.replace(/\/$/, "")}/react`;

/** Which of the project's files are not the latest ones, or with names, what differs in them. */
async function compare(project, registry, names) {
  const { astro, react, at, src, prefix } = readProject(project);
  if (react) registry = reactOf(registry);
  if (react && isShadcn(project)) {
    if (!names.length) throw new Error("Which component? yaypril diff button");
    await collect(registry, names);
    return shadcn(project, names, ["--diff"]);
  }
  if (!react && !astro) {
    if (names.some((name) => name !== "theme"))
      throw new Error(
        "Your agent rebuilt the components for this framework, so there is no copy to compare. For the theme: yaypril diff theme",
      );
    names = ["theme"];
  }
  const all = (await index(registry)).map((item) => item.name);
  // Asked by name first, so a wrong one is named before anything is printed.
  if (names.length) await collect(registry, names);
  const items = fit(await only(registry, names.length ? names : all), prefix);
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
        `\n${at}${path}${mine ? "" : " (you do not have this file)"}`,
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
      all: { type: "boolean", short: "a" },
      overwrite: { type: "boolean", short: "o" },
      agents: { type: "boolean", default: true },
      starter: { type: "boolean", default: true },
      cwd: { type: "string", short: "c", default: "." },
      registry: { type: "string", default: DEFAULT_REGISTRY },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
  const [command, ...names] = positionals;
  const { all, overwrite, agents, starter, registry } = values;
  const here = resolve(values.cwd);

  if (values.version) {
    const pkg = new URL("../package.json", import.meta.url);
    return console.log(JSON.parse(readFileSync(pkg, "utf8")).version);
  }
  if (values.help || !command) return console.log(HELP);

  const project = home(here);
  if (project !== here)
    console.log(`The components are in ${relative(here, project)}.\n`);

  if (command === "list") {
    for (const { name, description } of await components(registry))
      console.log(`${name.padEnd(16)}${description}`);
    return;
  }
  if (command === "view") {
    if (!names.length) throw new Error("Which component? yaypril view button");
    // Looking needs no project. In a React one, show what it would get.
    const { react, at } = existsSync(join(project, "package.json"))
      ? readProject(project)
      : { at: "src/" };
    const from = react ? reactOf(registry) : registry;
    await collect(from, names);
    for (const item of await only(from, names)) {
      console.log(`# ${item.name}`);
      console.log(
        `needs: ${item.registryDependencies.join(", ") || "nothing"}`,
      );
      console.log(
        `packages: ${Object.keys(item.dependencies).join(", ") || "none"}`,
      );
      for (const file of item.files)
        console.log(`\n--- ${at}${file.path} ---\n${file.content}`);
    }
    return;
  }
  if (command === "diff") return compare(project, registry, names);
  if (command === "init") {
    const { astro, react } = readProject(project);
    if (react && isShadcn(project))
      return console.log(
        `shadcn/ui has already set this project up, so there is nothing to do. Your theme stays, and ours take its colours.

To add a component: ${runner(project)} yaypril@latest add button`,
      );
    if (react) {
      const wanted = await fetchItems(project, reactOf(registry), [
        "theme",
        "utils",
      ]);
      const result = copy(project, wanted);
      if (agents) tellAgents(project);
      reactSteps(project, wanted, result);
      console.log(
        `\nTo add a component: ${runner(project)} yaypril@latest add button`,
      );
      return;
    }
    if (!astro) {
      copy(project, await fetchItems(project, registry, ["theme"]));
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
    const wanted = await fetchItems(project, registry, [
      "theme",
      "utils",
      ...(empty ? STARTER : []),
    ]);
    // A package that apps share builds nothing: its apps set that up.
    const { prefix } = readProject(project);
    if (prefix) addTailwind(project);
    const todo = prefix ? addAlias(project) : null;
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

  import "${prefix ?? "<this package>/"}styles/globals.css";

It already imports Tailwind and the fonts.`,
    );
    console.log(`To add components: ${runner(project)} yaypril@latest add`);
    if (todo) console.log(`\n${todo}`);
    return;
  }
  if (command === "add") {
    const { astro, react, framework } = readProject(project);
    if (!framework && isWorkspace(project))
      throw new Error(
        "This is the top of a monorepo. Name the app: yaypril add button --cwd apps/web",
      );
    if (!framework)
      throw new Error(
        `No framework we know in package.json. The components are for React, Astro, Vue, Angular, Svelte and Solid: ${DOCS}`,
      );
    if (all)
      names.push(...(await components(registry)).map(({ name }) => name));
    if (!names.length) {
      // A script or an agent has no keyboard to choose with.
      if (!process.stdin.isTTY || !process.stdout.isTTY)
        throw new Error("Which component? yaypril add button");
      names.push(...(await pick(await components(registry))));
      if (!names.length) return console.log("Nothing was added.");
    }
    const wanted = await fetchItems(
      project,
      react ? reactOf(registry) : registry,
      names,
    );
    if (react && isShadcn(project))
      return shadcn(project, names, overwrite ? ["--overwrite"] : []);
    if (react)
      return reactSteps(
        project,
        wanted,
        copy(
          project,
          wanted,
          await toReplace(project, wanted, names, overwrite),
        ),
      );
    if (!astro) {
      // An agent builds the components for this framework.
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
    copy(project, wanted, await toReplace(project, wanted, names, overwrite));
    if (
      readProject(project).prefix &&
      (!hasTailwind(project) || !hasAlias(project))
    )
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
