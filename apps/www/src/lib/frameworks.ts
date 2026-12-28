/** The frameworks a component can be added to, and what an agent is told for each. */
import type { IconName } from "@/components/ui/icon/registry";
import { item, needs } from "./registry";
import { CLI, NAME, RAW_REGISTRY, REPO, SITE_URL } from "./site";

/** Its id is also the name of its logo. */
export type Framework = { id: IconName; label: string };

export const astro: Framework = { id: "astro", label: "Astro" };
/** The ones an agent rebuilds a component for. */
export const ported: Framework[] = [
  { id: "react", label: "React" },
  { id: "vue", label: "Vue" },
  { id: "angular", label: "Angular" },
  { id: "svelte", label: "Svelte" },
  { id: "solid", label: "Solid" },
];
export const frameworks = [astro, ...ported];

/** Their names in a sentence: "React, Vue and Svelte". */
export const portedNames = (type: "conjunction" | "disjunction") =>
  new Intl.ListFormat("en-GB", { type }).format(ported.map((f) => f.label));

/** A framework by its id. */
export function frameworkOf(id: string): Framework {
  const found = frameworks.find((framework) => framework.id === id);
  if (!found) throw new Error(`No framework "${id}"`);
  return found;
}

/** The page that sets a framework up. */
export const guideHref = ({ id }: Framework) =>
  id === astro.id ? "/docs/installation" : `/docs/${id}`;

/** A component's registry file on GitHub, for people. The prompts link to the raw one. */
export const source = (name: string) =>
  `${REPO}/blob/main/registry/${name}.json`;

/** A component's docs page. With .md after it, the same page as Markdown. */
const docs = (name: string) =>
  new URL(`/docs/components/${name}`, SITE_URL).href;

const bullets = (names: string[]) =>
  names.map((name) => `- ${RAW_REGISTRY}/${name}.json`).join("\n");
const steps = (lines: (string | false)[]) =>
  lines
    .filter(Boolean)
    .map((line, i) => `${i + 1}. ${line}`)
    .join("\n");

/** What to paste into a coding agent to get a component into a project. */
export function prompt(name: string, { id, label }: Framework): string {
  const builtOn = needs(name);
  const reading = `Read the docs and the source before you write anything.

Docs, with examples, props, keyboard support and events. If they do not open, work from the source:
- ${docs(name)}.md (Markdown, best for you to read)
- ${docs(name)} (the same page, with live examples)

Source. Each file is JSON with a "files" list of paths and contents:
${bullets([name])}`;
  const shared = builtOn.length
    ? `\n\nIt builds on these. Read them too, and reuse what the project already has:\n${bullets(builtOn)}`
    : "";
  if (id === astro.id)
    return `Add the ${NAME} "${name}" component to this Astro project.

${reading}${shared}

${steps([
  `If src/styles/globals.css is missing, run: npx ${CLI} init. Then run: npx ${CLI} add ${name}`,
  'If the command cannot run, copy every file above into src/ at its "path", and install the packages listed under "dependencies" at those versions.',
  'Import "@/styles/globals.css" once, in the layout. It already imports Tailwind, so remove any second Tailwind import.',
  "Keep files I have changed. Ask before overwriting one.",
  "Run the project's type check, then show me a short usage example.",
])}`;

  const own = item(name).files.some((file) => file.content.includes("<yp-"));
  return `Add the ${NAME} "${name}" component to this ${label} project.

${reading}${shared}

The source is written for Astro and Tailwind CSS 4. Rebuild it as native ${label} code. Do not add Astro.

${steps([
  "Look at this project first: language, folders, import aliases, Tailwind setup, theme tokens and existing components. Follow its conventions over the source's.",
  `Make one ${label} component per .astro part. Keep the part names, props, defaults, classes and data attributes.`,
  `Behaviour comes from UI SDK. Where the source uses @ui-sdk/web (the ui-* elements), use @ui-sdk/${id}, which has the same components. Install it with @ui-sdk/core, then read node_modules/@ui-sdk/${id}/docs/llms.txt before writing code.`,
  own &&
    `The yp-* elements are the kit's own. Port the .ts files behind them to ${label}, and clean up listeners when the component unmounts.`,
  "Add the tokens and utilities it needs from theme.json to the project's global stylesheet. Keep the project's own values where a name is already taken.",
  "Keep keyboard support, focus handling, screen reader names and reduced motion working as in the source.",
  "Run the project's type check and linter. Then show me a short usage example, and list anything you could not match.",
])}`;
}
