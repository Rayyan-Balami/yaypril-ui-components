/** The frameworks a component can be added to, and what an agent is told for each. */
import { chain, hasFiles, item, type Kit, needs, sdk } from "./registry";
import { CLI, NAME, RAW, REPO, SITE_URL } from "./site";

export type FrameworkId =
  "angular" | "astro" | "react" | "solid" | "svelte" | "vue";

/**
 * "helpers" are libraries its projects may already get behaviour from, and "hook" is what it calls
 * a hook.
 */
export type Framework = {
  id: FrameworkId;
  label: string;
  helpers?: string;
  hook?: string;
};

const astro: Framework = { id: "astro", label: "Astro" };
export const react: Framework = {
  id: "react",
  label: "React",
  helpers: "Base UI, Radix, React Aria, Ark UI or Headless UI",
};
/** The ones an agent rebuilds every component for. */
export const ported: Framework[] = [
  {
    id: "vue",
    label: "Vue",
    helpers: "Reka UI, Ark UI or Headless UI",
    hook: "composable",
  },
  {
    id: "angular",
    label: "Angular",
    helpers: "Angular CDK, Angular Aria or spartan/ui",
    hook: "function that gives a signal, and cleans up with DestroyRef",
  },
  {
    id: "svelte",
    label: "Svelte",
    helpers: "Bits UI, Melt UI or Ark UI",
    hook: "function with runes, in a .svelte.ts file",
  },
  {
    id: "solid",
    label: "Solid",
    helpers: "Kobalte, Corvu or Ark UI",
    hook: "primitive that gives a signal, and cleans up with onCleanup",
  },
];
/** In the order people see them. The first is shown until they choose. */
export const frameworks = [react, astro, ...ported];

/** The ids `data-for` lists, for what only some frameworks see: one of them, or all but one. */
export const idsFor = ({
  framework,
  not,
}: {
  framework?: FrameworkId;
  not?: FrameworkId;
}) =>
  frameworks
    .map(({ id }) => id)
    .filter((id) => (framework ? id === framework : id !== not))
    .join(" ");

/** Their names in a sentence: "Vue, Angular and Svelte". */
export const portedNames = new Intl.ListFormat("en-GB").format(
  ported.map((f) => f.label),
);

/** A framework by its id. */
export function frameworkOf(id: string): Framework {
  const found = frameworks.find((framework) => framework.id === id);
  if (!found) throw new Error(`No framework "${id}"`);
  return found;
}

/** The page that sets a framework up. */
export const guideHref = ({ id }: Framework) => `/docs/${id}`;

/** A component's registry file on GitHub, for people. The prompts link to the raw one. */
export const source = (name: string, kit: Kit) =>
  `${REPO}/blob/main/${folder(kit)}/${name}.json`;
/** Where the registry keeps the files of a framework. */
const folder = (kit: Kit) => (kit === "react" ? "registry/react" : "registry");

/** Hooks are named as what they are called by: use-in-view. */
export const isHook = (name: string) => name.startsWith("use-");

/** The docs page of a component or a hook. With .md after it, the same page as Markdown. */
export const docsHref = (name: string) =>
  new URL(`/docs/${isHook(name) ? "hooks" : "components"}/${name}`, SITE_URL)
    .href;

const bullets = (names: string[], kit: Kit) =>
  names.map((name) => `- ${RAW}/${folder(kit)}/${name}.json`).join("\n");
const steps = (lines: (string | false)[]) =>
  lines
    .filter(Boolean)
    .map((line, i) => `${i + 1}. ${line}`)
    .join("\n");

/** A file of a UI SDK package, for a project that gets its behaviour from another library. */
const sdkFile = (pkg: "core" | "web", path: string) =>
  `https://unpkg.com/${sdk(pkg)}/${path}`;

/** The same for a hook, which is a small file with no styles. */
function hookPrompt(name: string, { id, label, hook }: Framework) {
  const ask = (kit: Kit) => bullets(chain(name, kit).filter(isHook), kit);
  const native = hasFiles(id);
  return `Add the ${NAME} "${name}" hook to this ${label} project.

Read the docs, with an example: ${docsHref(name)}${id === "react" ? "" : ".astro"}.md

Source. Each file is JSON with a "files" list of paths and contents:
${native ? ask(id) : `${ask("astro")}\n\nThe same for React, to compare:\n${ask("react")}`}

${steps([
  native &&
    `Run: npx ${CLI} add ${name}. If the command cannot run, copy every file above into src/, or into the project folder if there is no src/, at its "path".`,
  !native &&
    "Look at this project first. If it already has a helper that does this, its own or from a library, say so and ask before you add another.",
  !native &&
    `Rewrite it as a ${label} ${hook}. Keep its name, its arguments and what it gives. Stop its listeners and timers when the component goes, and do not touch the browser on the server.`,
  "Run the project's type check, then show me a short usage example.",
])}`;
}

/** What to paste into a coding agent to get a component or a hook into a project. */
export function prompt(name: string, framework: Framework): string {
  if (isHook(name)) return hookPrompt(name, framework);
  const { id, label, helpers } = framework;
  // Without files of its own, a framework gets the Astro ones to work from.
  const kit = hasFiles(id) ? id : "astro";
  const native = kit === id;
  const builtOn = needs(name, kit);
  const reading = `Read the docs and the source before you write anything.

Docs, with examples, props, keyboard support and events. If they do not open, work from the source:
- ${docsHref(name)}${kit === "astro" ? ".astro" : ""}.md (Markdown, best for you to read)
- ${docsHref(name)} (the same page, with live examples)

Source. Each file is JSON with a "files" list of paths and contents:
${bullets([name], kit)}`;
  const shared = builtOn.length
    ? `\n\nIt builds on these. Read them too, and reuse what the project already has:\n${bullets(builtOn, kit)}`
    : "";
  if (native) {
    // A React project does not always have a src folder.
    const [has, into, where] =
      kit === "astro"
        ? ["src/styles/globals.css", "src/", "in the layout"]
        : [
            "styles/theme.css (in src/, if the project has that folder)",
            "src/, or into the project folder if there is no src/,",
            "where the app imports its CSS now, such as app/layout.tsx or src/main.tsx",
          ];
    return `Add the ${NAME} "${name}" component to this ${label} project.

${reading}${shared}

${steps([
  `If ${has} is missing, run: npx ${CLI} init. Then run: npx ${CLI} add ${name}`,
  `If the command cannot run, copy every file above into ${into} at its "path", and install the packages listed under "dependencies" at those versions.`,
  `Import "@/styles/globals.css" once, ${where}. It already imports Tailwind, so remove any second Tailwind import.`,
  "Keep files I have changed. Ask before overwriting one.",
  "Run the project's type check, then show me a short usage example.",
])}`;
  }

  const code = chain(name)
    .flatMap((each) => item(each).files)
    .map((file) => file.content)
    .join("\n");
  const behaviour = code.includes("<ui-");
  const elements = [
    ...new Set(
      item(name).files.flatMap((file) =>
        [...file.content.matchAll(/@ui-sdk\/web\/([a-z-]+)/g)].map(
          ([, entry]) => sdkFile("web", `docs/components/${entry}.md`),
        ),
      ),
    ),
  ];
  const about = elements.length
    ? `\n\nWhat its ui-* elements do:\n${elements.map((url) => `- ${url}`).join("\n")}`
    : "";
  return `Add the ${NAME} "${name}" component to this ${label} project.

${reading}${shared}${about}

The source is written for Astro and Tailwind CSS 4. Rebuild it as native ${label} code. Do not add Astro or @ui-sdk/web.

${steps([
  `Look at this project first: language, folders, import aliases, Tailwind setup, theme tokens and existing components${behaviour ? ", and the library those get their behaviour from" : ""}. Follow its conventions over the source's. If it already has a "${name}" component, ask before you replace it.`,
  behaviour &&
    `Choose one library for behaviour (focus, keyboard, open and close). The ui-* elements in the source mark where it is needed.
   - If the project's components already use one, such as ${helpers}, use that. Match each ui-* element to the part there that does the same job, not just one with the same name. If none does, build that part yourself.
   - If they use none, or theirs has no match for this component, install @ui-sdk/${id} and @ui-sdk/core. Read the start of node_modules/@ui-sdk/${id}/docs/llms.txt, then the page of each component you use in docs/components.`,
  `Make one ${label} component per .astro part of "${name}". Keep the part names, props, defaults, classes and data-slot values.${behaviour ? ' Where a ui-* element shows no data-slot, it is the tag without "ui-", such as select-trigger, and goes on the button or input inside when it wraps one.' : ""} From what it builds on, port only what it uses.`,
  behaviour &&
    `Where the library differs from the source, follow the library: its prop names, its way to do "asChild" and "for", and its state attributes and CSS variables in the classes (the source uses names such as data-open and --anchor-width). If it has no such part, use a plain element with the same data-slot.`,
  "Where a class targets a ui-* or yp-* tag, target its data-slot instead. Those tags will not exist here.",
  code.includes("<yp-") &&
    `The yp-* elements are the kit's own and need no library. Use a plain element with the same data-slot. If a .ts file gives one behaviour, port that to ${label} and clean up its listeners on unmount.`,
  id === "vue" &&
    "Give optional boolean props a default of undefined. Vue turns a missing one into false, which would switch features off.",
  `Set up the styles in the project's global stylesheet, unless the ${NAME} theme.css is already there.
   - ${behaviour ? "With UI SDK, import" : "If the project uses UI SDK, import"} @ui-sdk/core/layer.css and @ui-sdk/core/web.css in the order globals.css in theme.json does.
   - ${behaviour ? "With another library" : "If not"}, copy the rules for the data-slot values you use, the general [data-slot] rules and the --ui-* variables they read, from ${sdkFile("core", "dist/web.css")} into the components layer. Point the colour variables at the theme tokens, as theme.css does, and rename state attributes as in your classes.
   - Add only the tokens and utilities it needs from theme.json. Keep the project's own fonts, page styles and way of doing dark mode, and its value where a name is taken. Changing a Tailwind default such as --radius-md would alter the rest of the project, so write those values into the component's own classes.`,
  'Install any other package the code you port imports, at the version under "dependencies".',
  `Keep keyboard support, focus handling, screen reader names and reduced motion working as in the source.${behaviour ? " Where your library has its own keyboard behaviour, keep the library's and list the difference." : ""}`,
  "Run the project's type check and linter, and try the component in a browser if you can. Then show me a short usage example, and list anything you could not match or test.",
])}`;
}
