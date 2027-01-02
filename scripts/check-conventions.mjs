/**
 * Checks the kit's components against CONVENTIONS.md. Run by `pnpm check`.
 * Every rule here is one written in CONVENTIONS.md; a failure names the file, the line and the rule.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const UI = join(ROOT, "packages/components/src/components/ui");
const HOOKS = join(ROOT, "packages/components/src/hooks");
const LIBS = [join(ROOT, "packages/components/src/lib/ui"), HOOKS];

const problems = [];
const report = (file, index, text, rule) => {
  const line = index < 0 ? 0 : text.slice(0, index).split("\n").length;
  problems.push(`${relative(ROOT, file)}:${line}  ${rule}`);
};

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const pascal = (kebab) =>
  kebab.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase());

/** Index of the `>` that closes the tag starting at `start`, skipping {expressions} and quotes. */
function tagEnd(text, start) {
  let depth = 0;
  let quote = null;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (c === quote) quote = null;
    } else if ((c === '"' || c === "'") && depth === 0) quote = c;
    else if (c === "{") depth++;
    else if (c === "}") depth--;
    else if (c === ">" && depth === 0) return i;
  }
  return -1;
}

const SIZES = new Set(["xs", "sm", "default", "lg"]);
const DASHES = /[\u2013\u2014]/;

const folders = readdirSync(UI).filter((name) =>
  statSync(join(UI, name)).isDirectory(),
);
for (const folder of folders) {
  const dir = join(UI, folder);
  const files = readdirSync(dir);
  const family = pascal(folder);

  // ---------- Files
  for (const name of files) {
    if (name.endsWith(".astro") && !name.startsWith(family))
      report(
        join(dir, name),
        -1,
        "",
        `Files: component name must start with "${family}"`,
      );
  }

  // ---------- React: every part, under the same name
  if (!files.includes("index.tsx"))
    report(join(dir, "index.tsx"), -1, "", "Files: no React version");
  else {
    const path = join(dir, "index.tsx");
    const text = readFileSync(path, "utf8");
    for (const name of files.filter((each) => each.endsWith(".astro"))) {
      const part = name.replace(".astro", "");
      if (!new RegExp(`\\b${part}\\b`).test(text))
        report(path, -1, text, `React: ${part} is missing`);
      // Written twice, the two would drift apart.
      const astro = readFileSync(join(dir, name), "utf8");
      for (const [classes] of text.matchAll(
        // Long ones, and what a part has of its own, which goes through cn.
        /"[^"\n]{45,}"|(?<=\bcn\(\s*)"(?:[^"\s]+ ){2,}[^"\s]+"/g,
      ))
        if (astro.includes(classes) && /[a-z]-[\w[(]/.test(classes))
          report(
            path,
            text.indexOf(classes),
            text,
            `React: put the classes ${name} has too in variants.ts`,
          );
    }
  }

  const scriptName = `${folder}.ts`;
  const root = files.includes(`${family}.astro`)
    ? readFileSync(join(dir, `${family}.astro`), "utf8")
    : "";
  // Its behaviour comes from the SDK, so it has no script of its own.
  if (/^<ui-/m.test(root)) {
    if (!root.includes("@ui-sdk/web/"))
      report(
        join(dir, `${family}.astro`),
        -1,
        "",
        "Scripts: a UI-SDK component must import its @ui-sdk/web entry",
      );
  } else if (files.includes(scriptName)) {
    const path = join(dir, scriptName);
    // A primitive that React shares has a file of its own.
    const primitive = files.includes("primitive.ts")
      ? "primitive.ts"
      : scriptName;
    const text = readFileSync(join(dir, primitive), "utf8");
    const name = path.split("/").at(-2);
    if (!text.includes(`name: "${name}"`))
      report(
        path,
        -1,
        text,
        `Scripts: define a "${name}" primitive with definePrimitive`,
      );
  }
}

for (const path of walk(UI)) {
  const text = readFileSync(path, "utf8");
  const folder = relative(UI, path).split("/")[0];

  // ---------- Comments: no en or em dashes
  const dash = text.search(DASHES);
  if (dash >= 0) report(path, dash, text, "Comments: no en or em dashes");

  // ---------- Comments: a prop's comment says what it does, not where it comes from
  for (const m of text.matchAll(/\/\*\*\s*UI-SDK `/g))
    report(path, m.index, text, "Comments: say what the prop does");

  // ---------- Imports: relative inside the folder, alias everywhere else
  for (const m of text.matchAll(/from "(\.\.\/[^"]*)"/g))
    report(
      path,
      m.index,
      text,
      `Files: import "${m[1]}" with the @/ alias, not ../`,
    );
  for (const m of text.matchAll(
    new RegExp(`from "@/components/ui/${folder}/([^"]+)"`, "g"),
  ))
    report(
      path,
      m.index,
      text,
      `Files: import "./${m[1]}" relatively inside its own folder`,
    );

  // ---------- Styling: icons only through <Icon>. A code draws its value, which is not an icon
  if (!["icon", "qr-code", "barcode"].includes(folder))
    for (const m of text.matchAll(/<svg\b|[✓✔✕✖×]|"@remixicon\/react"/g))
      report(path, m.index, text, "Styling: draw icons with <Icon name=…>");

  // ---------- Styling: what holds an icon gives it a size only when it has none of its own
  for (const m of text.matchAll(/\[&[_>]svg\]:size-/g))
    report(
      path,
      m.index,
      text,
      "Styling: write [&_svg:not([class*='size-'])]:size-…, so an icon keeps its own size",
    );

  // ---------- Styling: what is off, and what has the focus, looks the same everywhere
  for (const m of text.matchAll(
    /disabled\]?:(?:cursor-default|opacity-(?!40\b|100\b)\d+)|outline-solid|focus-visible:outline-(?!2\b)\d/g,
  ))
    report(
      path,
      m.index,
      text,
      "Styling: off is opacity-40 with cursor-not-allowed, and a focus outline is outline-2, without outline-none",
    );

  // ---------- DOM contract: variant and size are on the element. One that renders a Button hands them on
  if (path.endsWith(".astro") && !/<Button\b/.test(text))
    for (const m of text.matchAll(/^\t(variant|size)\?:/gm))
      if (
        !text.includes(`data-${m[1]}={${m[1]}}`) &&
        !text.includes(`"data-${m[1]}": ${m[1]}`)
      )
        report(
          path,
          m.index,
          text,
          `DOM contract: write data-${m[1]}={${m[1]}} on the element`,
        );

  // ---------- Comments: {/* */} in markup, since <!-- --> ships to the page
  if (path.endsWith(".astro"))
    for (const m of text.matchAll(/<!--/g))
      report(
        path,
        m.index,
        text,
        "Comments: use {/* */} in markup; <!-- --> ships to the page",
      );

  if (path.endsWith(".astro")) checkAstro(path, text);
  if (path.endsWith(".ts")) checkTs(path, text);
}

// ---------- React draws the same icons as Astro, under the same names
const iconsOf = (text) =>
  [...text.matchAll(/^ {2}"?([\w-]+)"?(?:: (\w+))?,$/gm)].map(
    ([, name, drawing = name]) => [name, drawing],
  );
const registry = readFileSync(join(UI, "icon/registry.ts"), "utf8");
const reactIcons = readFileSync(join(UI, "icon/index.tsx"), "utf8");
const drawnInReact = new Map(iconsOf(reactIcons));
// arrow-down-s-line.svg is RiArrowDownSLine there.
const files = new Map(
  [...registry.matchAll(/^import (\w+) from ".*\/([\w-]+)\.svg\?raw"/gm)].map(
    ([, drawing, file]) => [
      drawing,
      `Ri${file.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())}`,
    ],
  ),
);
for (const [name, drawing] of iconsOf(registry))
  if (files.has(drawing) && drawnInReact.get(name) !== files.get(drawing))
    report(
      join(UI, "icon/index.tsx"),
      -1,
      reactIcons,
      `Styling: "${name}" must draw ${files.get(drawing)}, as in registry.ts`,
    );

// ---------- An element of our own does something, or it is plain HTML and sends no script
for (const path of walk(UI).filter((path) => path.endsWith(".ts"))) {
  const text = readFileSync(path, "utf8");
  for (const m of text.matchAll(/definePrimitive\(\{[\s\S]*?\n\}\);/g))
    if (!/\b(?:attrs|bind|on|press|keys|onOptions)\b/.test(m[0]))
      report(
        path,
        m.index,
        text,
        "Scripts: this part only has looks, so write it as plain HTML",
      );
}

// ---------- Every <yp-…> tag is registered, or it never becomes a part of its component
const registered = new Set();
const sources = walk(UI);
for (const path of sources.filter((path) => path.endsWith(".ts"))) {
  // A component passes its tags to createParts, each written out in full.
  for (const [, tag] of readFileSync(path, "utf8").matchAll(/"yp-([a-z-]+)"/g))
    registered.add(tag);
}
for (const path of sources.filter((path) => path.endsWith(".astro"))) {
  const text = readFileSync(path, "utf8");
  for (const m of text.matchAll(/<yp-([a-z-]+)/g))
    if (!registered.has(m[1]))
      report(
        path,
        m.index,
        text,
        `Scripts: declare "yp-${m[1]}" with createParts`,
      );
}

for (const path of LIBS.flatMap(walk)) {
  const text = readFileSync(path, "utf8");
  const dash = text.search(DASHES);
  if (dash >= 0) report(path, dash, text, "Comments: no en or em dashes");
  checkExportDocs(path, text);
}

function checkAstro(path, text) {
  const fence = text.indexOf("---", 3);
  const front = fence > 0 ? text.slice(0, fence) : "";
  const body = fence > 0 ? text.slice(fence + 3) : text;
  const bodyAt = fence + 3;

  // ---------- Props
  if (/interface Props\b/.test(front))
    report(
      path,
      front.search(/interface Props/),
      text,
      "Props: use type Props =, not interface",
    );
  if (/Astro\.props as\b/.test(front))
    report(
      path,
      front.search(/Astro\.props as/),
      text,
      "Props: type Props instead of casting Astro.props",
    );
  if (/\.\.\.rest\b/.test(front) && !/type Props\b/.test(front))
    report(path, 0, text, "Props: declare type Props");

  // Every own prop has a /** */ comment on the line above.
  const props = front.match(/type Props =[\s\S]*?\n};?\n/)?.[0] ?? "";
  const propsAt = front.indexOf(props);
  const lines = props.split("\n");
  let depth = 0;
  lines.forEach((line, i) => {
    const before = depth;
    depth +=
      (line.match(/\{/g) ?? []).length - (line.match(/\}/g) ?? []).length;
    const prop = line.match(/^\t(["\w-]+)\??:/);
    if (!prop || before !== 1) return;
    const name = prop[1].replaceAll('"', "");
    if (
      name === "value" &&
      /page loads|when the page loads|starting/i.test(lines[i - 1] ?? "")
    )
      report(
        path,
        propsAt + props.indexOf(line),
        text,
        `Props: "${name}" names live state; starting state is defaultValue`,
      );
    const above = lines[i - 1]?.trim() ?? "";
    if (!above.endsWith("*/"))
      report(
        path,
        propsAt + props.indexOf(line),
        text,
        `Props: prop "${name}" needs a /** */ doc comment`,
      );
  });

  // ---------- A part that hands over to its child leaves data-slot to the SDK, or both get styled
  for (const m of body.matchAll(/<ui-[\w-]+/g)) {
    const tag = body.slice(m.index, tagEnd(body, m.index));
    if (/as-child=\{/.test(tag) && /data-slot="/.test(tag))
      report(
        path,
        bodyAt + m.index,
        text,
        'Props: write data-slot={asChild ? undefined : "..."} on a part that takes asChild',
      );
  }

  // ---------- {...rest}: last on a native element, first on a component
  for (const m of body.matchAll(/\{\.\.\.rest\}/g)) {
    const start = body.lastIndexOf("<", m.index);
    const end = tagEnd(body, start);
    const tag = body.slice(start + 1).match(/^[\w.]+/)?.[0] ?? "";
    const inside = body.slice(start + 1 + tag.length, end).replace(/\/$/, "");
    const before = inside.slice(0, inside.indexOf("{...rest}")).trim();
    const after = inside
      .slice(inside.indexOf("{...rest}") + "{...rest}".length)
      .replace(/set:html=\{[^}]*\}/, "")
      .trim();
    const native = /^[a-z]/.test(tag) || tag === "Tag";
    if (native && after)
      report(
        path,
        bodyAt + m.index,
        text,
        `Props: on <${tag}> write {...rest} last, so the component's own attributes win`,
      );
    if (!native && before)
      report(
        path,
        bodyAt + m.index,
        text,
        `Props: on <${tag}> write {...rest} first, so the component's own props win`,
      );
  }

  // ---------- DOM contract: buttons are named for what they do and end in -trigger
  for (const m of body.matchAll(/<(button|Button)\b/g)) {
    const end = tagEnd(body, m.index);
    const part = body.slice(m.index, end).match(/data-part="([a-z-]+)"/)?.[1];
    if (part && part !== "trigger" && !part.endsWith("-trigger"))
      report(
        path,
        bodyAt + m.index,
        text,
        `DOM contract: button part "${part}" must end in -trigger`,
      );
  }

  // ---------- Styling: a <style> block is global and scoped with :where()
  for (const m of body.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) {
    const css = m[1].replace(/\/\*[\s\S]*?\*\//g, "");
    // The open rules. One inside another is scoped by the outer one.
    const open = [];
    for (const rule of css.matchAll(/([^{};]+)\{|\}/g)) {
      if (rule[0] === "}") {
        open.pop();
        continue;
      }
      const prelude = rule[1].trim();
      const nested = open.some((outer) => !outer.startsWith("@"));
      open.push(prelude);
      if (nested) continue;
      if (prelude.startsWith("@") || /^(from|to|[\d.]+%)$/.test(prelude))
        continue;
      for (const selector of prelude
        .split(/,(?![^()]*\))/)
        .map((x) => x.trim())) {
        if (!/^(:where\(\s*)?\[data-slot="/.test(selector))
          report(
            path,
            bodyAt + m.index,
            text,
            `Styling: start "${selector.split("\n")[0]}" from [data-slot] or :where([data-slot="…"])`,
          );
      }
    }
  }
}

function checkTs(path, text) {
  const name = path.split("/").pop();
  checkExportDocs(path, text);

  if (name === "variants.ts") {
    for (const m of text.matchAll(/export (?:const|function|type) (\w+)/g)) {
      const id = m[1];
      const ok =
        /Class$/.test(id) ||
        /Variants$/.test(id) ||
        /^[A-Z]\w*(Size|Variant|Align|Orientation)$/.test(id);
      if (!ok)
        report(
          path,
          m.index,
          text,
          `Styling: variants.ts exports <name>Class, <name>Variants or a <Name>Size/Variant type ("${id}")`,
        );
    }
    for (const m of text.matchAll(/export type (\w+Size) =([^;]+);/g)) {
      const values = [...m[2].matchAll(/"([^"]+)"/g)].map((v) => v[1]);
      // Square icon-only sizes pair with the text sizes: icon, icon-xs, icon-sm, icon-lg.
      const odd = values.filter(
        (v) => !SIZES.has(v.replace(/^icon-?/, "") || "default"),
      );
      if (odd.length)
        report(
          path,
          m.index,
          text,
          `Props: sizes are xs | sm | default | lg (${m[1]} has ${odd.join(", ")})`,
        );
    }
  }

  // ---------- Scripts: state that styles read is an attribute, not a class. The theme is the `dark` class.
  for (const m of text.matchAll(/classList\.(?!toggle\("dark")/g))
    report(
      path,
      m.index,
      text,
      "Scripts: style state with a data attribute, not a class",
    );
}

/** Every export carries a /** *\/ comment directly above it. */
function checkExportDocs(path, text) {
  const lines = text.split("\n");
  let offset = 0;
  lines.forEach((line, i) => {
    if (/^export (async )?(function|const|type|class|interface) /.test(line)) {
      let j = i - 1;
      while (j >= 0 && lines[j].trim().startsWith("//")) j--;
      if (!lines[j]?.trim().endsWith("*/"))
        report(
          path,
          offset,
          text,
          `Comments: export needs a /** */ doc comment: ${line.slice(0, 60)}`,
        );
    }
    offset += line.length + 1;
  });
}

// ---------- Docs: every component and hook has a page, and every demo is shown on one
const WWW = join(ROOT, "apps/www/src");
const PAGES = join(WWW, "content/docs");
const pages = new Map(
  ["components", "hooks"]
    .flatMap((folder) => walk(join(PAGES, folder)))
    .map((path) => [
      relative(PAGES, path).replace(".mdx", ""),
      readFileSync(path, "utf8"),
    ]),
);
const hooks = readdirSync(join(HOOKS, "ui"));
for (const file of hooks)
  if (!existsSync(join(HOOKS, "react", file)))
    report(join(HOOKS, "react", file), -1, "", "Files: no React version");
for (const name of [
  ...folders.map((folder) => `components/${folder}`),
  ...hooks.map((file) => `hooks/${file.replace(".ts", "")}`),
])
  if (!pages.has(name))
    report(join(PAGES, `${name}.mdx`), -1, "", "Docs: it has no docs page");
// The usage is what people paste first, so it has to work as it is.
for (const [name, text] of pages)
  for (const framework of ["astro", "react"]) {
    const page = join(PAGES, `${name}.mdx`);
    const usage = text
      .split(`<For framework="${framework}">\n\n## Usage\n`)[1]
      ?.split("\n</For>")[0];
    if (!usage) {
      report(page, -1, "", `Docs: no usage for ${framework}`);
      continue;
    }
    const imported = new Set(
      [...usage.matchAll(/^import (?:\{([^}]+)\}|(\w+)) from/gm)].flatMap(
        ([, names = "", part]) => [
          part,
          ...names.split(",").map((each) => each.trim()),
        ],
      ),
    );
    for (const [, tag] of usage.matchAll(/(?<!\w)<([A-Z]\w*)/g))
      if (!imported.has(tag))
        report(
          page,
          -1,
          "",
          `Docs: the usage for ${framework} does not import ${tag}`,
        );
  }
const shown = [...pages.values()].join("\n");
for (const path of walk(join(WWW, "demos"))) {
  const name = relative(join(WWW, "demos"), path).replace(/\.\w+$/, "");
  if (!shown.includes(`<Demo name="${name}" />`))
    report(path, -1, "", "Docs: no page shows this demo");
  if (path.endsWith(".astro") && !existsSync(path.replace(/astro$/, "tsx")))
    report(path, -1, "", "Docs: this demo has no React version beside it");
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(
    `\n${problems.length} convention problem(s). See CONVENTIONS.md.`,
  );
  process.exit(1);
}
console.log("Conventions: all components follow CONVENTIONS.md.");
