/** Looking at, and setting up, the project the components go into. */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { SHADCN } from "./links.mjs";

const LOCKFILES = {
  "pnpm-lock.yaml": "pnpm",
  "yarn.lock": "yarn",
  "bun.lock": "bun",
  "bun.lockb": "bun",
  "package-lock.json": "npm",
};
const MANAGERS = new Set(Object.values(LOCKFILES));
const CONFIGS = ["mjs", "ts", "js", "mts", "cjs"].map(
  (ext) => `astro.config.${ext}`,
);
const TAILWIND_IMPORT = /@import\s+["']tailwindcss["']/;

/** `dir` and every folder above it. */
function* upwards(dir) {
  for (let at = resolve(dir); ; at = dirname(at)) {
    yield at;
    if (dirname(at) === at) return;
  }
}

/** A JSON file, naming it when it cannot be read. */
function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    throw new Error(`Could not read ${file}: ${error.message}`);
  }
}

/** What gives a framework away in package.json. React is last: other projects can have it too. */
const FRAMEWORKS = [
  { id: "astro", label: "Astro", packages: ["astro"] },
  { id: "angular", label: "Angular", packages: ["@angular/core"] },
  { id: "svelte", label: "Svelte", packages: ["svelte"] },
  { id: "solid", label: "Solid", packages: ["solid-js"] },
  { id: "vue", label: "Vue", packages: ["vue", "nuxt"] },
  { id: "react", label: "React", packages: ["react", "next"] },
];

/** What the project has installed, and its framework if it is one of ours. */
export function readProject(dir) {
  const file = join(dir, "package.json");
  if (!existsSync(file))
    throw new Error("No package.json here. Run this in your app's folder.");
  const { dependencies, devDependencies, peerDependencies, exports } =
    readJson(file);
  // A package that apps share names its framework as a peer.
  const installed = {
    ...peerDependencies,
    ...dependencies,
    ...devDependencies,
  };
  const framework = FRAMEWORKS.find(({ packages }) =>
    packages.some((name) => installed[name]),
  );
  const react = framework?.id === "react";
  const alias = react ? aliasOf(dir) : null;
  const folder = alias && inside(dir, alias.folder);
  // React projects differ in where their code is. The alias says, and without one there is src/.
  const at = folder ?? (react && !existsSync(join(dir, "src")) ? "" : "src/");
  return {
    installed,
    framework,
    astro: framework?.id === "astro",
    react,
    at,
    aliased: folder !== null,
    // What its imports start with. Apps do not know the alias of a package they share, which has
    // `exports`, so there they are relative.
    prefix: exports ? null : (folder !== null && alias?.prefix) || "@/",
    src: resolve(dir, at),
  };
}

/** `to` as a folder of `dir`, like "src/", or "" for `dir` itself. Null when it is outside. */
function inside(dir, to) {
  const folder = relative(dir, to).split(sep).join("/");
  if (folder.startsWith("..")) return null;
  return folder && `${folder}/`;
}

/** The alias of a React project, and the folder it points at: "@/", or "~/" as React Router has it. */
function aliasOf(dir) {
  // Vite keeps the alias in tsconfig.app.json.
  for (const name of ["tsconfig.json", "tsconfig.app.json", "jsconfig.json"]) {
    const file = join(dir, name);
    if (!existsSync(file)) continue;
    const { paths, from } = pathsOf(file);
    for (const prefix of ["@/", "~/"]) {
      const target = [paths?.[`${prefix}*`] ?? []].flat()[0];
      if (target?.endsWith("*"))
        return { prefix, folder: resolve(from, target.slice(0, -1)) };
    }
  }
  return null;
}

/** The `paths` of a config, its own or inherited, and the folder they are read from. */
function pathsOf(file) {
  const { extends: parents, compilerOptions } =
    parseLoose(readFileSync(file, "utf8")) ?? {};
  const dir = dirname(file);
  const { paths, baseUrl } = compilerOptions ?? {};
  if (paths) return { paths, from: resolve(dir, baseUrl ?? ".") };
  // The last one wins.
  for (const name of [parents ?? []].flat().reverse()) {
    const parent = extended(name, dir);
    const found = parent ? pathsOf(parent) : {};
    if (found.paths) return found;
  }
  return {};
}

/** The local file that `extends` names, or null for one in a package. */
function extended(name, dir) {
  if (!name.startsWith(".")) return null;
  const base = resolve(dir, name);
  const file = existsSync(base) ? base : `${base}.json`;
  return existsSync(file) ? file : null;
}

/** The project that keeps the components of `dir`: itself, or the package its alias points at. */
export function home(dir) {
  const alias = aliasOf(dir);
  if (!alias || inside(dir, alias.folder) !== null) return dir;
  // The top of a monorepo is not a package of it.
  for (const at of upwards(alias.folder))
    if (existsSync(join(at, "package.json"))) return isWorkspace(at) ? dir : at;
  return dir;
}

/** Whether `dir` is the top of a monorepo. */
export const isWorkspace = (dir) =>
  existsSync(join(dir, "pnpm-workspace.yaml")) ||
  Boolean(readJson(join(dir, "package.json")).workspaces);

/** Fail unless the project's packages are installed, so Astro's own command can run. */
export function assertInstalled(dir) {
  for (const at of upwards(dir))
    if (
      existsSync(join(at, "node_modules/astro/package.json")) ||
      // Yarn can install without a node_modules folder.
      existsSync(join(at, ".pnp.cjs"))
    )
      return;
  throw new Error(
    "Astro is not installed here. Install the project's dependencies first.",
  );
}

/** The package manager the project names or has a lockfile for, else the one running this. */
export function packageManager(dir) {
  for (const at of upwards(dir)) {
    const file = join(at, "package.json");
    if (existsSync(file)) {
      const named = readJson(file).packageManager?.split("@")[0];
      if (MANAGERS.has(named)) return named;
    }
    for (const [lock, name] of Object.entries(LOCKFILES))
      if (existsSync(join(at, lock))) return name;
  }
  const agent = process.env.npm_config_user_agent?.split("/")[0];
  return MANAGERS.has(agent) ? agent : "npm";
}

const RUNNERS = { pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx" };

/** How the project's package manager runs a command that is not installed. */
export const runner = (dir) => RUNNERS[packageManager(dir)] ?? "npx";

function run(dir, command, args, { quiet = false } = {}) {
  // Package managers are .cmd files on Windows, which need a shell, and a shell reads ^.
  const shell = process.platform === "win32";
  const { status } = spawnSync(
    command,
    shell ? args.map((arg) => `"${arg}"`) : args,
    {
      cwd: dir,
      // Quiet hides what the command prints, not its errors.
      stdio: quiet ? ["ignore", "ignore", "inherit"] : "inherit",
      shell,
    },
  );
  if (status !== 0)
    throw new Error(`"${command} ${args.join(" ")}" failed. Run it yourself.`);
}

/** Whether shadcn/ui set the project up, and our theme did not. */
export const isShadcn = (dir) =>
  existsSync(join(dir, "components.json")) &&
  !existsSync(join(readProject(dir).src, "styles/theme.css"));

/** Let shadcn's own command do it: it knows where the project keeps its files and styles. */
export function shadcn(dir, names, flags = []) {
  const [command, ...before] = runner(dir).split(" ");
  const urls = names.map((name) => `${SHADCN}/${name}.json`);
  const args = [...before, "shadcn@latest", "add", ...urls, ...flags];
  console.log(`This project uses shadcn/ui, so its command does this:

  ${command} ${args.join(" ")}
`);
  run(dir, command, args);
}

/** What to say about packages the project has at a version the components were not built with. */
export function mismatches(installed, packages) {
  return Object.entries(packages).flatMap(([name, version]) => {
    const have = installed[name];
    // "catalog:" and "workspace:" keep the version elsewhere.
    if (!have || have.includes(":")) return [];
    const wanted = version.replace(/^[\^~]/, "");
    const found = have.replace(/^[\^~]/, "");
    if (found === wanted) return [];
    // A beta has no compatible range. Otherwise only another major version matters.
    const major = (text) => text.match(/^\d+/)?.[0];
    const differs =
      wanted.includes("-") ||
      (major(found) !== undefined && major(found) !== major(wanted));
    return differs
      ? [`Note: ${name} is ${have}; these components use ${version}.`]
      : [];
  });
}

/** Install the packages the project lacks, at the versions the components were built with. */
export function install(dir, packages) {
  const { installed } = readProject(dir);
  for (const note of mismatches(installed, packages)) console.warn(note);
  const missing = Object.entries(packages).filter(([name]) => !installed[name]);
  if (!missing.length) return;
  const manager = packageManager(dir);
  const verb = manager === "npm" ? "install" : "add";
  const exact = manager === "yarn" || manager === "bun";
  // A beta is saved exactly: a range would let a later beta change the components under you.
  for (const beta of [false, true]) {
    const specs = missing
      .filter(([, version]) => version.includes("-") === beta)
      .map(([name, version]) => `${name}@${version}`);
    if (!specs.length) continue;
    console.log(`Installing ${specs.join(" ")}`);
    const flags = beta ? [exact ? "--exact" : "--save-exact"] : [];
    run(dir, manager, [verb, ...flags, ...specs]);
  }
}

const configOf = (dir) => CONFIGS.find((name) => existsSync(join(dir, name)));

/** Whether the Astro config already loads Tailwind. */
export function hasTailwind(dir) {
  const config = configOf(dir);
  return Boolean(
    config &&
      readFileSync(join(dir, config), "utf8").includes("@tailwindcss/vite"),
  );
}

/** Set Tailwind up with Astro's own command, unless the config already has it. */
export function addTailwind(dir) {
  const css = join(dir, "src/styles/global.css");
  const had = existsSync(css);
  if (had && TAILWIND_IMPORT.test(readFileSync(css, "utf8")))
    console.warn(
      "Note: src/styles/global.css imports Tailwind, and so does globals.css. Keep one of the two.",
    );
  if (hasTailwind(dir)) return;
  const manager = packageManager(dir);
  const exec = { npm: ["npx"], pnpm: ["pnpm", "exec"], yarn: ["yarn"] }[
    manager
  ] ?? ["bunx"];
  console.log("Adding Tailwind");
  // Its closing advice names a stylesheet this removes again, so it is not shown.
  run(dir, exec[0], [...exec.slice(1), "astro", "add", "tailwind", "--yes"], {
    quiet: true,
  });
  // globals.css imports Tailwind itself, so the file Astro just made would load it twice.
  if (
    !had &&
    existsSync(css) &&
    /^\s*@import\s+["']tailwindcss["'];?\s*$/.test(readFileSync(css, "utf8"))
  )
    rmSync(css);
}

/** JSON with comments and trailing commas, as tsconfig allows. Null when it is not that. */
function parseLoose(text) {
  const string = String.raw`("(?:\\.|[^"\\])*")`;
  const plain = text
    .replace(
      new RegExp(`${string}|//[^\\n]*|/\\*[\\s\\S]*?\\*/`, "g"),
      (_, kept) => kept ?? "",
    )
    .replace(
      new RegExp(`${string}|,(?=\\s*[}\\]])`, "g"),
      (_, kept) => kept ?? "",
    );
  try {
    return JSON.parse(plain);
  } catch {
    return null;
  }
}

/** Whether a config this one extends from a local file sets `paths`, which ours would replace. */
function inheritsPaths(config, dir) {
  return [config.extends ?? []].flat().some((name) => {
    const file = extended(name, dir);
    if (!file) return false;
    const parent = parseLoose(readFileSync(file, "utf8"));
    if (!parent) return true;
    return (
      Boolean(parent.compilerOptions?.paths) ||
      inheritsPaths(parent, dirname(file))
    );
  });
}

/** The project's tsconfig, and how `@/*` should be written in it. */
function alias(dir) {
  const file = join(dir, "tsconfig.json");
  const text = existsSync(file) ? readFileSync(file, "utf8") : "{}";
  const config = parseLoose(text);
  const options = config?.compilerOptions ?? {};
  // Paths are read from baseUrl when there is one, else from the config's folder.
  const base = resolve(dir, options.baseUrl ?? ".");
  const under = relative(base, resolve(dir, "src")).split(sep).join("/");
  const target = !under
    ? "./*"
    : under.startsWith("..")
      ? `${under}/*`
      : `./${under}/*`;
  const current = [options.paths?.["@/*"] ?? []].flat();
  const mapped =
    current.length === 1 &&
    resolve(base, current[0]) === resolve(dir, "src", "*");
  return { file, text, config, options, target, current, mapped };
}

/** Whether `@/*` already points at src/. */
export function hasAlias(dir) {
  return alias(dir).mapped;
}

/** Point `@/*` at src/ in tsconfig.json. Returns what the user has to do by hand, if anything. */
export function addAlias(dir) {
  const { file, text, config, options, target, current, mapped } = alias(dir);
  const manual = `Add to tsconfig.json: "paths": { "@/*": ["${target}"] }`;
  if (!config) return manual;
  if (mapped) return null;
  if (current.length)
    return `tsconfig.json maps "@/*" to ${current.join(", ")}. The components expect ${target}.`;
  if (!options.paths && inheritsPaths(config, dir)) return manual;
  // Comments or trailing commas: rewriting the file would lose them.
  try {
    JSON.parse(text);
  } catch {
    return manual;
  }
  config.compilerOptions = {
    ...options,
    paths: { ...options.paths, "@/*": [target] },
  };
  writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`);
  return null;
}
