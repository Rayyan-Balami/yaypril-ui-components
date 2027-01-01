/** The React files in the format of shadcn's command, for projects that already use shadcn/ui. */
import { item, kits } from "./registry";
import { SITE_URL } from "./site";

/** Its name, as run with npx. */
export const SHADCN = "shadcn@latest";

/** What `npx shadcn add` takes. */
export const shadcnHref = (name: string) =>
  new URL(`/r/${name}.json`, SITE_URL).href;

/** Every such project has its own. */
const THEIRS = new Set(["utils"]);
/**
 * What someone adds goes where every component goes, and the command asks before it replaces a file.
 * What that needs goes into a folder of our own: it must not replace their button, nor depend on it.
 */
const OURS = "yaypril";

/** Our greys, made from the colours of the project, so they suit any theme. */
const MIXED = {
  "border-hover": "color-mix(in oklab, var(--border), var(--foreground) 4%)",
  "border-strong": "color-mix(in oklab, var(--border), var(--foreground) 10%)",
  "secondary-strong":
    "color-mix(in oklab, var(--secondary), var(--foreground) 6%)",
};
/** The state names the stylesheet of shadcn/ui gives a meaning of its own. In brackets they keep ours. */
const STATES =
  /\bdata-(open|closed|checked|unchecked|selected|disabled|active|horizontal|vertical)(?=[:/])/g;

type Css = { [rule: string]: string | Css };

/** CSS as the nested object that command reads. Blocks with the same selector become one. */
function parse(css: string): Css {
  const root: Css = {};
  const open = [root];
  for (const [, text, end] of css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .matchAll(/([^{};]*)([{};])/g)) {
    const words = text.trim().replace(/\s+/g, " ");
    const at = open[open.length - 1];
    if (end === "{") {
      at[words] ??= {};
      open.push(at[words] as Css);
      continue;
    }
    if (words.startsWith("@")) at[words] = {};
    else if (words) {
      const colon = words.indexOf(":");
      at[words.slice(0, colon)] = words.slice(colon + 1).trim();
    }
    if (end === "}") open.pop();
  }
  return root;
}

/** The tokens shadcn/ui has too. A project keeps its own values for them. */
const SHARED =
  /^--(color-)?(background|foreground|card|popover|primary|secondary|muted|accent|destructive|border|input|ring|chart-\d|sidebar(-\w+)*|radius(-\w+)?)(-foreground)?$|^--font-/;

/** The tokens only we have, without their dashes. */
const own = (block: string | Css) =>
  Object.fromEntries(
    Object.entries(block)
      .filter(([name]) => name.startsWith("--") && !SHARED.test(name))
      .map(([name, value]) => [name.slice(2), value]),
  );

/** The part of our theme that shadcn/ui does not have. */
function theme() {
  const file = (name: string) =>
    parse(
      item("theme", "react").files.find(({ path }) => path === `styles/${name}`)
        ?.content ?? "",
    );
  const tokens = file("theme.css");
  const animations = tokens["@theme"] as Css;
  return {
    cssVars: {
      theme: { ...own(tokens["@theme inline"]), ...own(animations) },
      light: { ...own(tokens[":root"]), ...MIXED },
      dark: { ...own(tokens[".dark"]), ...MIXED },
    },
    css: {
      // In a layer under the utilities, wherever the import ends up.
      '@import "@ui-sdk/core/layer.css" layer(base)': {},
      ...Object.fromEntries(
        Object.entries(animations).filter(([name]) => name.startsWith("@")),
      ),
      "@layer base": {
        // Scripts read these, so they have to be in the page. The values are the project's own.
        ":root": Object.fromEntries(
          Object.keys(tokens["@theme static"]).map((name) => [
            name,
            `--theme(${name} inline)`,
          ]),
        ),
        '[data-slot="drawer-viewport"]': (tokens["@layer base"] as Css)[
          '[data-slot="drawer-viewport"]'
        ],
      },
      ...file("scrollbar.css"),
    },
  };
}

const names = [...kits.react.keys()].filter((name) => !THEIRS.has(name));
/** The files there are: each item, and each again as what another one needs. */
export const shadcnNames = [
  ...names,
  ...names.filter((name) => name !== "theme").map((name) => `${OURS}/${name}`),
];

/** One item, as https://ui.shadcn.com/docs/registry/registry-item-json describes it. */
export function shadcnItem(name: string) {
  const needed = name.startsWith(`${OURS}/`);
  const { registryDependencies, dependencies, files } = item(
    needed ? name.slice(OURS.length + 1) : name,
    "react",
  );
  const base = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
  };
  const packages = Object.entries(dependencies).map(
    ([pkg, version]) => `${pkg}@${version}`,
  );
  if (name === "theme")
    return {
      ...base,
      type: "registry:theme",
      // The project has Tailwind, and fonts of its own.
      dependencies: packages.filter((pkg) => pkg.startsWith("@ui-sdk/")),
      ...theme(),
    };
  return {
    ...base,
    dependencies: packages,
    type: "registry:item",
    registryDependencies: registryDependencies
      .filter((other) => !THEIRS.has(other))
      .map((other) =>
        shadcnHref(other === "theme" ? other : `${OURS}/${other}`),
      ),
    files: files.map(({ path, content }) => {
      const hook = path.startsWith("hooks/");
      const file = `${needed ? `${OURS}/` : ""}${path.slice(path.lastIndexOf("/") + 1)}`;
      return {
        path,
        type: hook ? "registry:hook" : "registry:ui",
        target: needed
          ? `@${hook ? "hooks" : "components"}/${file}`
          : `@${hook ? "hooks" : "ui"}/${file}`,
        content: content
          .replace(STATES, "data-[$1]")
          .replaceAll("@/components/ui/", `@/components/${OURS}/`)
          .replaceAll("@/hooks/", `@/hooks/${OURS}/`)
          // shadcn/ui has the fades for one direction, and not the one for both.
          .replaceAll("scroll-fade-xy", "scroll-fade-x"),
      };
    }),
  };
}
