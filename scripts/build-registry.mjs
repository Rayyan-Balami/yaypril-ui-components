/**
 * Writes registry/: one JSON file per installable item, which the yaypril command copies into a
 * project. registry/react/ has the same for React, where a component is a single file. An item's
 * files are its source; what it depends on is read from their imports, so there is no list to keep
 * by hand. With --check, fails when registry/ no longer matches the source.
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
const PROVIDED = new Set(["astro", "react", "react-dom"]);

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
    // The React version of a component or a hook has an item of its own.
    .filter(({ path }) => !path.endsWith(".tsx") && path !== "hooks/react")
    .flatMap(({ path, folder }) => (folder ? walk(path) : [path]));

// ---------- Items: every component folder, and the shared files they stand on
const items = new Map();
for (const { path, folder } of list("components/ui"))
  if (folder) items.set(basename(path), walk(path));
items.set("theme", walk("styles"));
items.set("utils", ["lib/ui/utils.ts"]);
items.set("popup", ["lib/ui/popup.ts"]);
items.set("control", ["lib/ui/control.ts"]);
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

/** Every module a file imports: statements, side-effect imports, import(), new URL() and CSS @import. */
function imports(text) {
  // Comments are dropped first, so an example in one is not read as an import.
  const code = text
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
  const patterns = [
    /^[ \t]*(?:import|export)\b(?:[^;'"]*?\bfrom)?[ \t]*["']([^"']+)["']/gm,
    /\bimport\(\s*["']([^"']+)["']\s*\)/g,
    /^[ \t]*@import\s+["']([^"']+)["']/gm,
    /\bnew URL\(\s*["']([^"':]+)["'],\s*import\.meta\.url/g,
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

/** Import statements with each name once, however many files asked for it. */
function joinImports(statements) {
  const named = new Map();
  const others = new Set();
  for (const statement of statements) {
    const [, type = "", names, from] =
      statement.match(/^import (type )?\{([^}]*)\} from ("[^"]+");/) ?? [];
    if (!from) {
      others.add(statement);
      continue;
    }
    const known = named.get(from) ?? new Set();
    for (const name of names.split(",").map((each) => each.trim()))
      if (name) known.add(name.startsWith("type ") ? name : type + name);
    named.set(from, known);
  }
  return [
    ...others,
    ...[...named].map(
      ([from, names]) => `import { ${[...names].join(", ")} } from ${from};\n`,
    ),
  ].join("");
}

const IMPORT = /^import\b[^;]*;\n/gm;
/** Where what several files share is: the files beside a component, such as its variants, or lib/ui. */
const SHARED =
  /"(\.\/[\w-]+|@\/components\/ui\/[\w-]+\/variants|@\/lib\/ui\/(?!utils")[\w-]+)"/;

/** The names an import statement brings in. */
const namesIn = (statement) =>
  (statement.match(/\{([^}]*)\}/)?.[1] ?? "")
    .split(",")
    .map((each) => each.trim().replace(/^type /, ""))
    .filter(Boolean);

/**
 * The declarations of `names` in a shared file, with what they stand on in turn, so a React file
 * has the styling it uses and no more. Gives them in the order they have to be in, and adds the
 * imports they need from elsewhere, such as a package, to `outside`.
 */
function declarations(path, names, found = new Map(), outside = new Set()) {
  const text = readFileSync(join(SRC, path), "utf8");
  const blocks = new Map();
  for (const block of text
    .replace(IMPORT, "")
    .trim()
    .split(/\n\n(?=\S)/)) {
    for (const [, name] of block.matchAll(
      /^(?:export )?(?:async )?(?:const|function|type) (\w+)/gm,
    ))
      blocks.set(name, block);
  }
  const from = new Map();
  const needs = new Map();
  for (const line of text.match(IMPORT) ?? [])
    for (const name of namesIn(line))
      if (SHARED.test(line)) from.set(name, shared(path, line));
      else {
        const [written] = line.match(new RegExp(`(?:type )?\\b${name}\\b`));
        needs.set(name, line.replace(/\{[^}]*\}/, `{ ${written} }`));
      }
  const seen = new Set();
  const written = new Set(found.values());
  const visit = (name) => {
    if (found.has(name) || seen.has(name)) return;
    seen.add(name);
    if (from.has(name))
      return declarations(from.get(name), [name], found, outside);
    const block = blocks.get(name);
    // A block of several constants is written once, whichever of them is asked for.
    if (!block || written.has(block)) return;
    written.add(block);
    // What it stands on goes first. A word in a comment or in a class is not a name.
    const code = block.replace(/\/\*[\s\S]*?\*\/|\/\/.*|"[^"]*"/g, "");
    for (const [word] of code.matchAll(/\b[A-Za-z]\w*\b/g)) {
      if (blocks.has(word) || from.has(word)) visit(word);
      if (needs.has(word)) outside.add(needs.get(word));
    }
    found.set(name, block);
  };
  for (const name of blocks.keys()) if (names.includes(name)) visit(name);
  return found;
}

/** The path of the shared file an import statement names. */
const shared = (path, statement) => {
  const id = statement.match(SHARED)[1];
  return `${id.startsWith("@/") ? id.slice(2) : posix.join(dirname(path), id)}.ts`;
};

/** A component's React version as one file, with the styling it uses written into it. */
function reactFile(name) {
  const path = `components/ui/${name}/index.tsx`;
  const CLIENT = /^"use client";\n/;
  const source = readFileSync(join(SRC, path), "utf8");
  const statements = source.match(IMPORT) ?? [];
  const body = source.replace(CLIENT, "").replace(IMPORT, "").trim();
  const found = new Map();
  const outside = new Set();
  for (const line of statements)
    if (SHARED.test(line))
      declarations(shared(path, line), namesIn(line), found, outside);
  const classes = [...found.values()].join("\n\n");
  const text = [
    // Only the first lines of a file can say "use client".
    source.match(CLIENT)?.[0] ?? "",
    joinImports([
      ...statements.filter((line) => !SHARED.test(line)),
      ...outside,
    ]),
    // What the component exports is listed at its end. React says className.
    classes
      .replace(/^export /gm, "")
      .replace(/\bclass\?:/g, "className?:")
      .replace(/\bopts\.class\b/g, "opts.className"),
    body,
  ].join("\n\n");
  return tidy(
    `${name}.tsx`,
    text
      .replaceAll("@/lib/ui/", "@/lib/")
      .replaceAll("@/hooks/react/", "@/hooks/"),
  );
}

/** A shared file up to the end of its first function, which is the part React uses. */
function firstFunction(path, name) {
  const text = readFileSync(join(SRC, path), "utf8");
  const start = text.slice(0, text.indexOf("\n}\n") + 3);
  if (!start.includes(`export function ${name}(`))
    fail(`${path} no longer starts with ${name}`);
  return start;
}

/** A hook's React version, with the function it shares with the Astro one written into it. */
function reactHook(name, shared) {
  const source = readFileSync(join(SRC, `hooks/react/${name}.ts`), "utf8");
  const line = `import { ${shared} } from "@/hooks/ui/${name}";\n`;
  if (!source.includes(line)) fail(`hooks/react/${name}.ts has no ${line}`);
  const own = firstFunction(`hooks/ui/${name}.ts`, shared);
  return tidy(
    `${name}.ts`,
    source.replace(line, `\n${own.replace(/^export /m, "")}`),
  );
}

/** What gives away that a file was written for the other framework. */
const FOREIGN = {
  astro: /\.tsx\b|\bclassName=|@ui-sdk\/react|@remixicon\/react|from "react"/,
  react: /\bastro\b|\byp-|<\/?ui-[a-z]|@ui-sdk\/web|\bclass=\{/i,
};
/** A user gets files native to their framework, which name no file that they do not have. */
function checkNative(framework, set) {
  const paths = [...set.values()].flat().map(({ path }) => path);
  for (const { path, content } of [...set.values()].flat()) {
    const foreign = content.match(FOREIGN[framework])?.[0];
    if (foreign) fail(`${path} for ${framework} has "${foreign}" in it`);
    for (const [, named] of content.matchAll(
      /\bsrc\/((?:components|hooks|lib|styles)\/[\w/.-]*\w)/g,
    ))
      if (!paths.some((each) => each.startsWith(named)))
        fail(`${path} for ${framework} names src/${named}, which is not there`);
  }
}

/** An item from its files. `find` gives the item an import path belongs to. */
function build(name, files, find) {
  const needs = new Set();
  const packages = new Set();
  // Components are styled by the theme's tokens, and hooks read them, which no import shows.
  if (/^(components|hooks)\//.test(files[0].path)) needs.add("theme");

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
  [
    "utils",
    [
      {
        path: "lib/utils.ts",
        content: firstFunction("lib/ui/utils.ts", "cn"),
      },
    ],
  ],
  [
    "use-breakpoint",
    [
      {
        path: "hooks/use-breakpoint.ts",
        content: reactHook("use-breakpoint", "breakpointQuery"),
      },
    ],
  ],
]);
for (const { path, folder } of list("components/ui")) {
  if (!folder) continue;
  const name = basename(path);
  react.set(name, [
    { path: `components/ui/${name}.tsx`, content: reactFile(name) },
  ]);
}
checkNative("astro", astro);
checkNative("react", react);
const reactOwner = new Map(
  [...react].flatMap(([name, files]) =>
    files.map(({ path }) => [path.replace(/\.tsx?$/, ""), name]),
  ),
);

/** Checks the types of the React files as a user gets them, away from the rest of the kit. */
function checkReact() {
  const home = join(ROOT, "packages/components");
  // In node_modules, so git and the linter leave it alone and packages are found.
  const dir = join(home, "node_modules/.registry-react");
  rmSync(dir, { recursive: true, force: true });
  const files = [...react.values()]
    .flat()
    .filter(({ path }) => /\.tsx?$/.test(path));
  for (const { path, content } of files) {
    mkdirSync(join(dir, dirname(path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  writeFileSync(
    join(dir, "tsconfig.json"),
    json({
      compilerOptions: {
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        jsx: "react-jsx",
        module: "esnext",
        moduleResolution: "bundler",
        target: "es2022",
        lib: ["es2022", "dom", "dom.iterable"],
        types: [],
        paths: { "@/*": ["./*"] },
      },
      files: files.map(({ path }) => path),
    }),
  );
  const { status, stdout } = spawnSync(
    join(ROOT, "apps/www/node_modules/.bin/tsc"),
    ["-p", dir],
    { encoding: "utf8" },
  );
  if (status !== 0) fail(`the React files have type errors:\n${stdout}`);
}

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
  checkReact();
  console.log(`Registry: ${count} items, ${reactCount} for React, up to date.`);
} else {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(join(OUT, "react"), { recursive: true });
  for (const [file, text] of output) writeFileSync(join(OUT, file), text);
  console.log(`Registry: wrote ${count} items, ${reactCount} for React.`);
}
