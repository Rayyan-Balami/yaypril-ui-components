/** Telling a coding agent, in the project's AGENTS.md, how to work with the components. */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DIFFERENCES, DOCS, INDEX } from "./links.mjs";
import { readProject, runner } from "./project.mjs";

const START = "<!-- yaypril:start -->";
const END = "<!-- yaypril:end -->";

/** What an agent should know. Links rather than copies, so it does not go out of date. */
function guide(dir) {
  const run = `${runner(dir)} yaypril@latest`;
  const { astro, react, at } = readProject(dir);
  const lines = react
    ? [
        `The components in \`${at}components/ui\` were copied in, so they are this project's own code. They are used like shadcn/ui, and are built on UI SDK (\`@ui-sdk/react\`).`,
        "",
        `- Before you build a piece of interface, look in \`${at}components/ui\`, then in the list of components: ${INDEX}`,
        `- Add one with \`${run} add <name>\`. It copies one file, or prints steps to follow when the component has no React version yet. It keeps files that were changed here.`,
        `- To update one, run \`${run} diff <name>\` and take over only what is needed. Ask before you use \`add --overwrite\`: it drops the changes made here.`,
        `- Read a component's page before you use it: ${DOCS}/<name>.md. Its examples are written for Astro: the parts and props have the same names here, and \`class\` is \`className\`.`,
        '- Import from the component\'s file: `import { Button } from "@/components/ui/button"`.',
        `- The app imports \`${at}styles/globals.css\`, once. It already imports Tailwind CSS.`,
      ]
    : astro
      ? [
          "The components in `src/components/ui` were copied in, so they are this project's own code.",
          "",
          `- Before you build a piece of interface, look in \`src/components/ui\`, then in the list of components: ${INDEX}`,
          `- Add one with \`${run} add <name>\`. It keeps files that were changed here.`,
          `- To update one, run \`${run} diff <name>\` and take over only what is needed. Ask before you use \`add --overwrite\`: it drops the changes made here.`,
          `- Read a component's page before you use it: ${DOCS}/<name>.md. What is not as in shadcn/ui: ${DIFFERENCES}`,
          '- Import each part from its own file: `import Button from "@/components/ui/button/Button.astro"`.',
          "- The layout imports `@/styles/globals.css`, once. It already imports Tailwind CSS.",
        ]
      : [
          "This project has the yaypril/ui theme. Its components are rebuilt here as this framework's own code.",
          "",
          `- Before you build a piece of interface, look at the components this project has, then in the list: ${INDEX}`,
          `- To add one, run \`${run} add <name>\` and follow the steps it prints.`,
          `- Read a component's page before you use it: ${DOCS}/<name>.md`,
          "- `src/styles/globals.css` is imported once. It already imports Tailwind CSS.",
        ];
  // Only what matters in every file. The page has the rest, so this stays short.
  const differences = react
    ? [
        "",
        `Three things are not as in shadcn/ui wherever you write code. Read the rest before you use a component the way you know it from there: ${DIFFERENCES}`,
        "",
        '- Icons are `<Icon name="check" />` from `@/components/ui/icon`, not imports from an icon library. Add a missing one to the list in that file.',
        '- There is no `asChild`. Pass the element to `render`: `<Button render={<a href="/home" />}>Home</Button>`.',
        '- A button in a form does not submit it unless it says `type="submit"`.',
      ]
    : [];
  return [
    START,
    "## UI components: yaypril/ui",
    "",
    ...lines,
    `- Use the theme's colours, such as \`bg-card\`, \`text-muted-foreground\` and \`border-border\`, not fixed ones. They are in \`${at}styles/theme.css\`, and change with the class \`dark\` on the \`html\` element.`,
    ...differences,
    END,
  ].join("\n");
}

/**
 * Add the guide to AGENTS.md, or bring the one there up to date. Only what is between the two
 * markers is ever touched. Returns what was done, or null when nothing had to be.
 */
export function addAgents(dir) {
  const file = join(dir, "AGENTS.md");
  const text = guide(dir);
  if (!existsSync(file)) {
    writeFileSync(file, `${text}\n`);
    return "added";
  }
  const current = readFileSync(file, "utf8");
  const start = current.indexOf(START);
  const end = current.indexOf(END, start);
  // One marker without the other: there is no telling where the guide stops.
  if (start === -1 ? current.includes(END) : end === -1) return "kept";
  const next =
    start === -1
      ? `${current.trimEnd()}\n\n${text}\n`.trimStart()
      : current.slice(0, start) + text + current.slice(end + END.length);
  if (next === current) return null;
  writeFileSync(file, next);
  return "updated";
}
