/** The Markdown twin of a docs page, for "Copy page" and for agents. */
import { astroSource, reactSource } from "./demos";
import {
  docsHref,
  type FrameworkId,
  frameworkOf,
  idsFor,
  ported,
  prompt,
} from "./frameworks";
import { hasCode, type Page } from "./nav";
import { note, parts } from "./props";
import { chain, item, type Kit, packages, sdk } from "./registry";
import { SHADCN, shadcnHref } from "./shadcn";
import { CLI, SITE_URL } from "./site";
import { colours, themeFile } from "./theme";

/** The kits a page is written out for. A component or a hook has a page of its own for Astro. */
export const markdownKits = (page: Page): Kit[] =>
  hasCode(page) ? ["react", "astro"] : ["react"];

/** Where a page's Markdown lives. */
export const markdownHref = (page: Page, kit: Kit = "react") =>
  `/docs/${page.id}${kit === "astro" ? ".astro" : ""}.md`;

const fence = (lang: string, code: string) =>
  `\`\`\`${lang}\n${code.trimEnd()}\n\`\`\``;

const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows]
    .map((row) => `| ${row.map((c) => c.replaceAll("|", "\\|")).join(" | ")} |`)
    .join("\n");

/** A `head={[…]}` or `rows={[…]}` attribute, written as plain strings. */
function list(tag: string, name: string) {
  const found = tag.match(new RegExp(`${name}=\\{(\\[[\\s\\S]*?\\])\\}`));
  if (!found) throw new Error(`Table without ${name}`);
  return JSON.parse(found[1].replace(/,(\s*\])/g, "$1"));
}

const attribute = (tag: string, name: string) =>
  tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";

const writers: Record<string, (tag: string, kit: Kit) => string> = {
  Demo(tag, kit) {
    const name = attribute(tag, "name");
    return kit === "astro"
      ? fence("astro", astroSource(name))
      : fence("tsx", reactSource(name));
  },
  PackageCommand(tag) {
    const run = attribute(tag, "run");
    const uiSdk = attribute(tag, "uiSdk");
    const add = uiSdk ? sdk(uiSdk) : attribute(tag, "add");
    return fence(
      "bash",
      run ? `npx ${attribute(tag, "bin") || CLI} ${run}` : `npm install ${add}`,
    );
  },
  Prompt: (tag) =>
    fence(
      "md",
      prompt(attribute(tag, "item"), frameworkOf(attribute(tag, "framework"))),
    ),
  Install(tag, kit) {
    const name = attribute(tag, "item");
    const command = fence("bash", `npx ${CLI} add ${name}`);
    const files = chain(name, kit).flatMap((n) => item(n, kit).files);
    const needed = packages(name, kit);
    const others = ported.map(
      ({ id, label }) =>
        `[${label}](${new URL(`/docs/prompts/${id}/${name}.md`, SITE_URL)})`,
    );
    return [
      command,
      `Or copy these files into \`src/\`: ${files.map((f) => `\`${f.path}\``).join(", ")}.${needed.length ? ` They need these packages: ${needed.join(", ")}.` : ""}`,
      kit === "react" &&
        `In a project that already uses shadcn/ui: \`npx ${SHADCN} add ${shadcnHref(name)}\`. It asks before it replaces a file, and what the component needs goes into \`components/yaypril\`.`,
      kit === "react" &&
        `This page is for React. [The same page for Astro](${docsHref(name)}.astro.md). In other frameworks the command prints the steps for a coding agent: ${others.join(", ")}.`,
    ]
      .filter(Boolean)
      .join("\n\n");
  },
  Table: (tag) => table(list(tag, "head"), list(tag, "rows")),
  ThemeColours: () =>
    table(
      ["Token", "Text on it", "What it is for"],
      colours.map(({ name, text, use }) => [name, text ?? "", use]),
    ),
  ThemeFile: () => fence("css", themeFile),
  ClassName: (_, kit) => (kit === "react" ? "`className`" : "`class`"),
  PropsTable(tag, kit) {
    const name = attribute(tag, "component");
    const found = parts(name, kit);
    const sections = found.map((part) =>
      [
        `### ${part.name}`,
        part.inherits.length ? `Also accepts ${part.inherits.join(", ")}.` : "",
        part.props.length
          ? table(
              ["Prop", "Type", "Default", "Description"],
              part.props.map((p) => [
                p.required ? `${p.name} (required)` : p.name,
                `\`${p.type}\``,
                p.default ? `\`${p.default}\`` : "",
                p.description,
              ]),
            )
          : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    );
    return [note(found), ...sections].filter(Boolean).join("\n\n");
  },
};

/** The page as Markdown, with each docs component written out. */
export function markdown(page: Page, kit: Kit = "react") {
  const all = !hasCode(page);
  // Code is left as written: only the tags in the prose stand for something.
  const body = (page.body ?? "")
    .replace(/<For ([^>]*)>\n([\s\S]*?)<\/For>(?:\n|$)/g, (_, tag, text) => {
      const ids = idsFor({
        framework: attribute(tag, "framework") as FrameworkId,
        not: attribute(tag, "not") as FrameworkId,
      });
      return all || ids.split(" ").includes(kit) ? `${text.trim()}\n` : "";
    })
    .split(/(```[\s\S]*?```|`[^`\n]*`)/)
    .map((chunk, i) =>
      i % 2
        ? chunk
        : chunk.replace(/<([A-Z]\w*)\b[\s\S]*?\/>/g, (tag, name) => {
            const write = writers[name];
            if (!write)
              throw new Error(`No Markdown for <${name}> in ${page.id}`);
            return write(tag, kit);
          }),
    )
    .join("")
    .replace(/\n{3,}/g, "\n\n");
  return `# ${page.data.title}\n\n${page.data.description}\n\n${body.trim()}\n`;
}
