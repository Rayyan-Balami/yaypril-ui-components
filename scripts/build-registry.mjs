/**
 * Writes registry/: one JSON file per installable item, which the yaypril command copies into a
 * project. registry/react/ has the same for React, where a component is a single file. An item's files are its source; what it depends on is read from their imports, so there is
 * no list to keep by hand. With --check, fails when registry/ no longer matches the source.
 */
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "packages/components/src");
const OUT = join(ROOT, "registry");
const DOCS = join(ROOT, "apps/www/src/content/docs/components");
const PINS = JSON.parse(
  readFileSync(join(ROOT, "packages/components/package.json"), "utf8"),
).dependencies;
/** Packages the user's project already has by definition. */
const PROVIDED = new Set(["astro", "react"]);

const fail = (message) => {
  console.error(`registry: ${message}`);
  process.exit(1);
};

const list = (dir) =>
  readdirSync(join(SRC, dir), { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith("."))
    .map((entry) => ({
      path: posix.join(dir, entry.name),
      folder: entry.isDirectory(),
    }));

const walk = (dir) =>
  list(dir)
    // The React version of a component sits beside the Astro one, and has an item of its own.
    .filter(({ path }) => !path.endsWith(".tsx"))
    .flatMap(({ path, folder }) => (folder ? walk(path) : [path]));

// ---------- Items: every component folder, and the shared files they stand on
const items = new Map();
for (const { path, folder } of list("components/ui"))
  if (folder) items.set(basename(path), walk(path));
items.set("theme", walk("styles"));
items.set("utils", ["lib/ui/utils.ts"]);
items.set("popup", ["lib/ui/popup.ts"]);
items.set("use-breakpoint", ["hooks/ui/use-breakpoint.ts"]);

const owner = new Map();
for (const [name, files] of items)
  for (const file of files) owner.set(file, name);
for (const file of walk("components").concat(walk("lib"), walk("hooks")))
  if (!owner.has(file)) fail(`${file} belongs to no item`);

/** The source file an import path names, as a bundler would find it. */
const resolve = (path) =>
  ["", ".ts", ".astro", ".css", "/index.ts"]
    .map((end) => path + end)
    .find((file) => owner.has(file));

/** Every module a file imports: statements, side-effect imports, import() and CSS @import. */
function imports(text) {
  // Comments are dropped first, so an example in one is not read as an import.
  const code = text
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
  const patterns = [
    /^[ \t]*(?:import|export)\b(?:[^;'"]*?\bfrom)?[ \t]*["']([^"']+)["']/gm,
    /\bimport\(\s*["']([^"']+)["']\s*\)/g,
    /^[ \t]*@import\s+["']([^"']+)["']/gm,
  ];
  return patterns.flatMap((p) => [...code.matchAll(p)].map((m) => m[1]));
}

/** Forms the reader above cannot follow, so the files they pull in would be left out. */
const UNREADABLE = /import\.meta\.glob|^\s*@(?:plugin|reference|config)\s/m;

const sorted = (values) => [...values].sort();

/** The title and description of a component's docs page, so they are written once. */
function about(name) {
  const page = join(DOCS, `${name}.mdx`);
  if (!existsSync(page)) return {};
  const front = readFileSync(page, "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1];
  const field = (key) =>
    front?.match(new RegExp(`^${key}: (.+)$`, "m"))?.[1].trim();
  return { title: field("title"), description: field("description") };
}

/** Lines up imports and layout, so a file put together from two reads as one. */
function tidy(path, content) {
  const { status, stdout, stderr } = spawnSync(
    join(ROOT, "node_modules/.bin/biome"),
    ["check", "--write", `--stdin-file-path=${path}`],
    { cwd: ROOT, input: content, encoding: "utf8" },
  );
  if (status !== 0) fail(`${path} could not be tidied: ${stderr}`);
  return stdout;
}

/** A component's React version as one file, with its variants written into it. */
function reactFile(name) {
  const dir = join(SRC, "components/ui", name);
  const IMPORT = /^import\b[^;]*;\n/gm;
  const split = (text) => [
    (text.match(IMPORT) ?? []).filter((line) => !line.includes('"./variants"')),
    text.replace(IMPORT, "").trim(),
  ];
  const [imports, body] = split(readFileSync(join(dir, "index.tsx"), "utf8"));
  const variants = join(dir, "variants.ts");
  const [shared, classes] = existsSync(variants)
    ? split(readFileSync(variants, "utf8"))
    : [[], ""];
  const text = [
    [...new Set([...imports, ...shared])].join(""),
    // What the component exports is listed at its end. React says className.
    classes
      .replace(/^export /gm, "")
      .replace(/\bclass\?:/g, "className?:")
      .replace(/\bopts\.class\b/g, "opts.className"),
    body,
  ].join("\n\n");
  return tidy(`${name}.tsx`, text.replaceAll("@/lib/ui/utils", "@/lib/utils"));
}

/** The class helper alone, where React projects look for it. */
function reactUtils() {
  const text = readFileSync(join(SRC, "lib/ui/utils.ts"), "utf8");
  const end = text.indexOf("\n}\n") + 3;
  if (!text.slice(0, end).includes("export function cn("))
    fail("lib/ui/utils.ts no longer starts with cn");
  return text.slice(0, end);
}

/** An item from its files. `find` gives the item an import path belongs to. */
function build(name, files, find) {
  const needs = new Set();
  const packages = new Set();
  // Every component is styled by the theme's tokens and utilities, which no import shows.
  if (name !== "theme" && files[0].path.startsWith("components/"))
    needs.add("theme");

  for (const { path, content } of files) {
    if (UNREADABLE.test(content))
      fail(`${path} pulls in files in a way the registry cannot follow`);
    for (const id of imports(content)) {
      const bare = id.split("?")[0];
      if (bare.startsWith(".") || bare.startsWith("@/")) {
        const target = find(
          bare.startsWith("@/")
            ? bare.slice(2)
            : posix.join(dirname(path), bare),
        );
        if (!target) fail(`${path} imports "${id}", which is in no item`);
        if (target !== name) needs.add(target);
        continue;
      }
      const parts = bare.split("/");
      const pkg = bare.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
      // `astro:` modules are built into Astro.
      if (PROVIDED.has(pkg) || pkg.startsWith("astro:")) continue;
      if (!PINS[pkg])
        fail(`${path} imports "${pkg}", which has no version in the kit`);
      packages.add(pkg);
    }
  }

  return {
    name,
    ...about(name),
    registryDependencies: sorted(needs),
    dependencies: Object.fromEntries(sorted(packages).map((p) => [p, PINS[p]])),
    files,
  };
}

const read = (paths) =>
  sorted(paths).map((path) => ({
    path,
    content: readFileSync(join(SRC, path), "utf8"),
  }));

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
const output = new Map();
/** Adds a set of items, name to files, to what is written. */
function add(folder, set, find) {
  const built = sorted(set.keys()).map((name) =>
    build(name, set.get(name), find),
  );
  for (const item of built)
    output.set(`${folder}${item.name}.json`, json(item));
  output.set(
    `${folder}index.json`,
    json({ items: built.map(({ files, ...summary }) => summary) }),
  );
  return built.length;
}

const astro = new Map([...items].map(([name, paths]) => [name, read(paths)]));
const react = new Map([
  ["theme", astro.get("theme")],
  ["utils", [{ path: "lib/utils.ts", content: reactUtils() }]],
]);
for (const name of items.keys())
  if (existsSync(join(SRC, "components/ui", name, "index.tsx")))
    react.set(name, [
      { path: `components/ui/${name}.tsx`, content: reactFile(name) },
    ]);
const reactOwner = new Map(
  [...react].flatMap(([name, files]) =>
    files.map(({ path }) => [path.replace(/\.tsx?$/, ""), name]),
  ),
);

const count = add("", astro, (path) => owner.get(resolve(path)));
const reactCount = add("react/", react, (path) => reactOwner.get(path));

const present = existsSync(OUT)
  ? readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith(".json"))
  : [];
if (process.argv.includes("--check")) {
  const stale = [
    ...[...output].filter(
      ([file, text]) =>
        !present.includes(file) ||
        readFileSync(join(OUT, file), "utf8") !== text,
    ),
    ...present.filter((file) => !output.has(file)).map((file) => [file]),
  ].map(([file]) => file);
  if (stale.length)
    fail(`out of date (${stale.join(", ")}). Run pnpm registry.`);
  console.log(`Registry: ${count} items, ${reactCount} for React, up to date.`);
} else {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(join(OUT, "react"), { recursive: true });
  for (const [file, text] of output) writeFileSync(join(OUT, file), text);
  console.log(`Registry: wrote ${count} items, ${reactCount} for React.`);
}
