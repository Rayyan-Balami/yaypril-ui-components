import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { stripVTControlCharacters } from "node:util";
import { addAgents } from "../src/agents.mjs";
import { changes, lines } from "../src/diff.mjs";
import { matching, start, step, view } from "../src/pick.mjs";
import {
  addAlias,
  assertInstalled,
  mismatches,
  packageManager,
  readProject,
} from "../src/project.mjs";
import { prompts } from "../src/prompt.mjs";
import { collect, packagesOf, write } from "../src/registry.mjs";
import { addStarter, FILES, isEmpty } from "../src/starter.mjs";

const registry = fileURLToPath(new URL("../../../registry", import.meta.url));
const CLI = fileURLToPath(new URL("../src/cli.mjs", import.meta.url));
const temp = () => mkdtempSync(join(tmpdir(), "yaypril-"));
const item = (path, content = "new", name = "a") => ({
  name,
  files: [{ path, content }],
});

test("an item brings everything it depends on, dependencies first", async () => {
  const names = (await collect(registry, ["date-picker"])).map((i) => i.name);
  assert.equal(names.at(-1), "date-picker");
  for (const needed of [
    "calendar",
    "button",
    "popup",
    "use-breakpoint",
    "theme",
  ])
    assert.ok(names.includes(needed), needed);
  assert.ok(names.indexOf("button") < names.indexOf("calendar"));
  assert.equal(new Set(names).size, names.length);
});

test("an unknown name is refused", async () => {
  await assert.rejects(collect(registry, ["nope"]), /Unknown component: nope/);
});

test("a path outside src is refused before anything is written", () => {
  const dir = temp();
  assert.throws(
    () => write([item("ok.txt"), item("../escape.txt")], join(dir, "src")),
    /outside .*src/,
  );
  assert.ok(!existsSync(join(dir, "src/ok.txt")));
});

test("a changed file is kept unless overwrite is set", () => {
  const dir = temp();
  assert.deepEqual(write([item("a.txt", "one")], join(dir, "src")).added, [
    "a.txt",
  ]);
  assert.deepEqual(write([item("a.txt", "one")], join(dir, "src")), {
    added: [],
    updated: [],
    kept: [],
  });
  assert.deepEqual(write([item("a.txt", "two")], join(dir, "src")).kept, [
    "a.txt",
  ]);
  assert.equal(readFileSync(join(dir, "src/a.txt"), "utf8"), "one");
  write([item("a.txt", "two")], join(dir, "src"), { overwrite: ["a"] });
  assert.equal(readFileSync(join(dir, "src/a.txt"), "utf8"), "two");
});

test("a dependency that could be a shell command is refused", () => {
  assert.throws(
    () => packagesOf([{ dependencies: { "a; rm -rf": "1" } }]),
    /Bad dependency/,
  );
});

test("the alias is added, and a tsconfig with comments is left alone", () => {
  const dir = temp();
  const file = join(dir, "tsconfig.json");
  writeFileSync(file, '{ "extends": "astro/tsconfigs/strict" }');
  assert.equal(addAlias(dir), null);
  const config = JSON.parse(readFileSync(file, "utf8"));
  assert.deepEqual(config.compilerOptions.paths["@/*"], ["./src/*"]);
  writeFileSync(file, "{ // mine\n }");
  assert.match(addAlias(dir), /paths/);
  assert.equal(readFileSync(file, "utf8"), "{ // mine\n }");
});

test("without a framework, init copies the theme and add says what is missing", async () => {
  const dir = temp();
  assert.throws(() => readProject(dir), /No package\.json/);
  // Already has the packages, so nothing is installed.
  const dependencies = packagesOf(await collect(registry, ["theme"]));
  writeFileSync(join(dir, "package.json"), JSON.stringify({ dependencies }));
  const run = (...args) =>
    spawnSync(process.execPath, [CLI, ...args, "--registry", registry], {
      cwd: dir,
      encoding: "utf8",
    });
  const init = run("init");
  assert.equal(init.status, 0, init.stderr);
  assert.ok(existsSync(join(dir, "src/styles/globals.css")));
  assert.ok(!existsSync(join(dir, "tsconfig.json")));
  assert.match(init.stdout, /added +AGENTS\.md/);
  const agents = readFileSync(join(dir, "AGENTS.md"), "utf8");
  assert.doesNotMatch(agents, /\.astro/);
  const add = run("add", "button");
  assert.equal(add.status, 1);
  assert.match(add.stderr, /No framework we know/);
  assert.ok(!existsSync(join(dir, "src/components")));
});

test("React gets one file per component, in src/ or beside app/", async () => {
  const dependencies = {
    react: "19.0.0",
    ...packagesOf(await collect(join(registry, "react"), ["button"])),
  };
  for (const at of ["src", "."]) {
    const dir = temp();
    writeFileSync(join(dir, "package.json"), JSON.stringify({ dependencies }));
    mkdirSync(join(dir, at), { recursive: true });
    const run = (...args) =>
      spawnSync(process.execPath, [CLI, ...args, "--registry", registry], {
        cwd: dir,
        encoding: "utf8",
      });
    const init = run("init");
    assert.equal(init.status, 0, init.stderr);
    assert.match(init.stdout, /"@\/\*"/);
    assert.match(readFileSync(join(dir, "AGENTS.md"), "utf8"), /asChild/);
    const add = run("add", "button");
    assert.equal(add.status, 0, add.stderr);
    const file = join(dir, at, "components/ui/button.tsx");
    const button = readFileSync(file, "utf8");
    assert.match(button, /export \{ Button, buttonVariants \}/);
    assert.doesNotMatch(button, /\.\/variants|lib\/ui/);
    assert.ok(existsSync(join(dir, at, "lib/utils.ts")));
    assert.equal(existsSync(join(dir, "src")), at === "src");
    // A hook is a file in hooks/, as a component is one in components/ui/.
    assert.match(run("add", "use-breakpoint").stdout, /added +(src\/)?hooks/);
    assert.ok(existsSync(join(dir, at, "hooks/use-breakpoint.ts")));
    assert.match(run("diff", "button").stdout, /same as the latest/);
    writeFileSync(file, "mine");
    assert.match(run("add", "button").stdout, /kept +(src\/)?components/);
    assert.equal(readFileSync(file, "utf8"), "mine");
    // Colours someone changed stay, whatever is added.
    const theme = join(dir, at, "styles/theme.css");
    writeFileSync(theme, "/* mine */");
    run("add", "button", "-o");
    assert.equal(readFileSync(file, "utf8"), button);
    assert.equal(readFileSync(theme, "utf8"), "/* mine */");
  }
});

test("in a shadcn/ui project, shadcn's own command adds the components", () => {
  const dir = temp();
  const bin = temp();
  writeFileSync(
    join(dir, "package.json"),
    '{ "packageManager": "npm@11.0.0", "dependencies": { "react": "19.0.0" } }',
  );
  writeFileSync(join(dir, "components.json"), "{}");
  writeFileSync(join(bin, "npx"), '#!/bin/sh\necho "ran $*"\n', {
    mode: 0o755,
  });
  const run = (...args) =>
    spawnSync(process.execPath, [CLI, ...args, "--registry", registry], {
      cwd: dir,
      encoding: "utf8",
      env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
    });
  const url = "https://ui.yaypril.com/r/button.json";
  const ran = (...args) => run(...args).stdout.match(/^ran (.*)$/m)?.[1];
  assert.equal(ran("add", "button"), `shadcn@latest add ${url}`);
  assert.equal(
    ran("add", "button", "--overwrite"),
    `shadcn@latest add ${url} --overwrite`,
  );
  assert.equal(ran("diff", "button"), `shadcn@latest add ${url} --diff`);
  assert.match(ran("add", "--all"), /accordion\.json .*use-[a-z-]+\.json$/);
  assert.equal(run("add", "nothing").status, 1);
  assert.match(run("init").stdout, /nothing to do/);
  assert.ok(!existsSync(join(dir, "src")));
  // With our theme in, the project is ours.
  mkdirSync(join(dir, "styles"));
  writeFileSync(join(dir, "styles/theme.css"), "");
  assert.equal(ran("diff", "button"), undefined);
});

test("a React project's alias says where the files go, and its own styles are kept", async () => {
  const dependencies = {
    next: "16.0.0",
    ...packagesOf(await collect(join(registry, "react"), ["button"])),
  };
  const dir = temp();
  writeFileSync(join(dir, "package.json"), JSON.stringify({ dependencies }));
  writeFileSync(
    join(dir, "tsconfig.json"),
    '{ "compilerOptions": { "paths": { "@/*": ["./app/*"] } } }',
  );
  mkdirSync(join(dir, "app/styles"), { recursive: true });
  writeFileSync(join(dir, "app/styles/globals.css"), "/* mine */");
  const run = (...args) =>
    spawnSync(process.execPath, [CLI, ...args, "--registry", registry], {
      cwd: dir,
      encoding: "utf8",
    });
  const add = run("add", "button");
  assert.ok(existsSync(join(dir, "app/components/ui/button.tsx")));
  assert.match(add.stdout, /kept +app\/styles\/globals\.css/);
  assert.match(add.stdout, /Put this at its top[\s\S]*theme\.css/);
  assert.doesNotMatch(add.stdout, /compilerOptions/);
  assert.match(
    run("view", "button").stdout,
    /app\/components\/ui\/button\.tsx/,
  );
  const mixed = run("add", "alert", "popup");
  assert.equal(mixed.status, 1);
  assert.ok(!existsSync(join(dir, "app/components/ui/alert.tsx")));
});

test("in a monorepo, the package that apps share gets the components", async () => {
  const root = temp();
  const put = (path, value) => {
    mkdirSync(join(root, path, ".."), { recursive: true });
    writeFileSync(join(root, path), JSON.stringify(value));
  };
  const needed = packagesOf(await collect(join(registry, "react"), ["button"]));
  put("package.json", { workspaces: ["apps/*", "packages/*"] });
  put("packages/ui/package.json", {
    exports: { "./*": "./src/*.tsx" },
    peerDependencies: { react: "19.0.0" },
    devDependencies: Object.fromEntries(
      Object.keys(needed).map((name) => [name, "catalog:"]),
    ),
  });
  put("apps/web/package.json", { dependencies: { react: "19.0.0" } });
  put("tsconfig.json", {
    compilerOptions: { paths: { "@/*": ["./packages/ui/src/*"] } },
  });
  put("apps/web/tsconfig.json", { extends: "../../tsconfig.json" });
  mkdirSync(join(root, "packages/ui/src"));
  const run = (...args) =>
    spawnSync(process.execPath, [CLI, ...args, "--registry", registry], {
      cwd: root,
      encoding: "utf8",
    });
  const add = run("add", "button", "--cwd", "apps/web");
  assert.equal(add.status, 0, add.stderr);
  assert.equal(add.stderr, "");
  assert.match(add.stdout, /The components are in \.\.\/\.\.\/packages\/ui/);
  const read = (path) =>
    readFileSync(join(root, "packages/ui/src", path), "utf8");
  // An app does not know the alias of a package, and does not read its classes.
  assert.match(read("components/ui/button.tsx"), /"\.\.\/\.\.\/lib\/utils"/);
  assert.doesNotMatch(read("components/ui/button.tsx"), /"@\//);
  assert.match(read("styles/globals.css"), /@source "\.\.\/"/);
  assert.match(
    run("diff", "button", "-c", "packages/ui").stdout,
    /is the same/,
  );
  assert.match(run("add", "button").stderr, /top of a monorepo/);
});

test("imports start as the project's own do", async () => {
  const dir = temp();
  const dependencies = {
    react: "19.0.0",
    ...packagesOf(await collect(join(registry, "react"), ["button"])),
  };
  writeFileSync(join(dir, "package.json"), JSON.stringify({ dependencies }));
  // As React Router has it.
  writeFileSync(
    join(dir, "tsconfig.json"),
    '{ "compilerOptions": { "paths": { "~/*": ["./app/*"] } } }',
  );
  const add = spawnSync(
    process.execPath,
    [CLI, "add", "button", "--registry", registry],
    { cwd: dir, encoding: "utf8" },
  );
  assert.match(add.stdout, /import "~\/styles\/globals\.css"/);
  assert.match(
    readFileSync(join(dir, "app/components/ui/button.tsx"), "utf8"),
    /from "~\/lib\/utils"/,
  );
});

test("the framework is read from package.json", () => {
  const dir = temp();
  const of = (dependencies) => {
    writeFileSync(join(dir, "package.json"), JSON.stringify({ dependencies }));
    return readProject(dir).framework?.id;
  };
  assert.equal(of({ next: "16.0.0", react: "19.0.0" }), "react");
  assert.equal(of({ nuxt: "4.0.0" }), "vue");
  assert.equal(of({ "@angular/core": "21.0.0" }), "angular");
  assert.equal(of({ "@sveltejs/kit": "2.0.0", svelte: "5.0.0" }), "svelte");
  assert.equal(of({ "solid-js": "2.0.0" }), "solid");
  // Astro with React in it is still an Astro project.
  assert.equal(of({ astro: "7.0.0", react: "19.0.0" }), "astro");
  assert.equal(of({ express: "5.0.0" }), undefined);
});

test("prompts come from the docs, one after another", async () => {
  const server = createServer(({ url }, response) => {
    response.statusCode = url.includes("nope") ? 404 : 200;
    response.end(`Prompt ${url}\n`);
  });
  await new Promise((resolve) => server.listen(0, resolve));
  const base = `http://localhost:${server.address().port}`;
  try {
    assert.equal(
      await prompts(["button", "card"], "vue", base),
      "Prompt /vue/button.md\n\n---\n\nPrompt /vue/card.md",
    );
    await assert.rejects(prompts(["nope"], "vue", base), /also on .*nope/);
  } finally {
    server.close();
  }
});

test("--no-agents leaves AGENTS.md alone", async () => {
  const dir = temp();
  const dependencies = packagesOf(await collect(registry, ["theme"]));
  writeFileSync(join(dir, "package.json"), JSON.stringify({ dependencies }));
  const { status, stderr } = spawnSync(
    process.execPath,
    [CLI, "init", "--no-agents", "--registry", registry],
    { cwd: dir, encoding: "utf8" },
  );
  assert.equal(status, 0, stderr);
  assert.ok(!existsSync(join(dir, "AGENTS.md")));
});

test("only our part of AGENTS.md is ever changed", () => {
  const dir = temp();
  const file = join(dir, "AGENTS.md");
  const read = () => readFileSync(file, "utf8");
  writeFileSync(join(dir, "pnpm-lock.yaml"), "");
  writeFileSync(file, "# Mine\n");
  writeFileSync(
    join(dir, "package.json"),
    '{ "dependencies": { "astro": "7.0.0" } }',
  );
  assert.equal(addAgents(dir), "updated");
  const first = read();
  assert.ok(first.startsWith("# Mine\n\n<!-- yaypril:start -->"));
  assert.match(first, /pnpm dlx yaypril@latest add/);
  assert.equal(addAgents(dir), null);

  // An old guide is replaced where it stands, and what is around it stays.
  writeFileSync(
    file,
    `${first.replace("## UI components", "## Old")}\n## More of mine\n`,
  );
  assert.equal(addAgents(dir), "updated");
  assert.equal(read(), `${first}\n## More of mine\n`);

  const broken = "# Mine\n<!-- yaypril:start -->\n";
  writeFileSync(file, broken);
  assert.equal(addAgents(dir), "kept");
  assert.equal(read(), broken);
});

test("a first page is made only in an empty project", () => {
  const dir = temp();
  const page = join(dir, "src/pages/index.astro");
  assert.equal(isEmpty(dir), false);
  mkdirSync(join(dir, "src/pages"), { recursive: true });
  writeFileSync(page, "---\n---\n<body>\n\t<h1>Mine</h1>\n</body>\n");
  assert.equal(isEmpty(dir), false);
  writeFileSync(page, "---\n---\n<body>\n\t<h1>Astro</h1>\n</body>\n");
  assert.equal(isEmpty(dir), true);
  addStarter(dir);
  assert.equal(readFileSync(page, "utf8"), FILES["src/pages/index.astro"]);
  assert.equal(isEmpty(dir), false);
});

test("the first page is the one in the docs", () => {
  const guide = readFileSync(
    new URL("../../../apps/www/src/content/docs/astro.mdx", import.meta.url),
    "utf8",
  );
  for (const [path, text] of Object.entries(FILES))
    assert.ok(guide.includes(text), path);
});

test("diff finds what differs, and in which direction", () => {
  const dir = temp();
  const latest = item("a.txt", "1\n2\n3\n4\n5\n6\n7\nnew\n");
  assert.equal(changes(latest, join(dir, "src")), null);
  write([item("a.txt", "1\n2\n3\n4\n5\n6\n7\nmine\n")], join(dir, "src"));
  const [file] = changes(latest, join(dir, "src"));
  assert.deepEqual(
    lines(file.mine, file.latest).map(stripVTControlCharacters),
    ["  ...", "  5", "  6", "  7", "- mine", "+ new", "  "],
  );
  // Line ends are not an edit.
  writeFileSync(
    join(dir, "src/a.txt"),
    latest.files[0].content.replaceAll("\n", "\r\n"),
  );
  assert.deepEqual(changes(latest, join(dir, "src")), []);
});

test("components are chosen from the list with the keyboard", () => {
  const items = ["badge", "button", "card"].map((name) => ({
    name,
    title: name,
    description: "Text ".repeat(40),
  }));
  const press = (...keys) =>
    keys.reduce(
      (state, key) =>
        step(state, key.length > 1 ? { name: key } : { sequence: key }),
      start(items),
    );
  assert.deepEqual(press("down", "return").result, ["button"]);
  assert.deepEqual(press("up", "return").result, ["card"]);
  assert.deepEqual(press("space", "down", "down", "space", "return").result, [
    "badge",
    "card",
  ]);
  assert.deepEqual(press("space", "space", "escape").result, []);
  const searched = press("b", "u");
  assert.deepEqual(
    matching(searched).map(({ name }) => name),
    ["button"],
  );
  assert.equal(press("z", "return").result, undefined);
  for (const line of view(searched, 40))
    assert.ok(stripVTControlCharacters(line).length < 40, line);
});

test("overwriting one item leaves what it builds on alone", () => {
  const dir = temp();
  const items = (text) => [
    item("theme.css", text, "theme"),
    item("button.astro", text, "button"),
  ];
  write(items("one"), join(dir, "src"));
  const result = write(items("two"), join(dir, "src"), {
    overwrite: ["button"],
  });
  assert.deepEqual(result.updated, ["button.astro"]);
  assert.deepEqual(result.kept, ["theme.css"]);
  assert.equal(readFileSync(join(dir, "src/theme.css"), "utf8"), "one");
});

test("the alias follows baseUrl, and either spelling of src counts", () => {
  const dir = temp();
  const file = join(dir, "tsconfig.json");
  const paths = () =>
    JSON.parse(readFileSync(file, "utf8")).compilerOptions.paths["@/*"];
  writeFileSync(file, '{ "compilerOptions": { "baseUrl": "./src" } }');
  assert.equal(addAlias(dir), null);
  assert.deepEqual(paths(), ["./*"]);
  writeFileSync(file, '{ "compilerOptions": { "paths": { "@/*": "src/*" } } }');
  assert.equal(addAlias(dir), null);
  writeFileSync(
    file,
    '{ /* mine */ "compilerOptions": { "paths": { "@/*": ["./src/*",] } } }',
  );
  assert.equal(addAlias(dir), null);
});

test("paths from an extended config are not replaced", () => {
  const dir = temp();
  writeFileSync(
    join(dir, "base.json"),
    '{ "compilerOptions": { "paths": { "~/*": ["./src/*"] } } }',
  );
  const file = join(dir, "tsconfig.json");
  writeFileSync(file, '{ "extends": "./base" }');
  assert.match(addAlias(dir), /paths/);
  assert.equal(readFileSync(file, "utf8"), '{ "extends": "./base" }');
});

test("a range on the same version is not a mismatch", () => {
  const wanted = { a: "1.0.0-beta.2", b: "2.1.0" };
  assert.deepEqual(mismatches({ a: "^1.0.0-beta.2", b: "^2.4.0" }, wanted), []);
  assert.equal(mismatches({ a: "1.0.0-beta.3", b: "3.0.0" }, wanted).length, 2);
});

test("the named package manager wins over a lockfile", () => {
  const dir = temp();
  writeFileSync(join(dir, "package-lock.json"), "{}");
  assert.equal(packageManager(dir), "npm");
  writeFileSync(
    join(dir, "package.json"),
    '{ "packageManager": "pnpm@10.0.0" }',
  );
  assert.equal(packageManager(dir), "pnpm");
});

test("errors name what is wrong", async () => {
  assert.throws(() => assertInstalled(temp()), /not installed/);
  await assert.rejects(collect(temp(), ["button"]), /index\.json/);
  await assert.rejects(collect(registry, ["Button"]), /Did you mean button/);
});
