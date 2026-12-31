/** The Markdown twin of a docs page, for "Copy page" and for agents. */
import { demoSource, reactDemo } from "./demos";
import {
  type FrameworkId,
  frameworkOf,
  idsFor,
  ported,
  prompt,
} from "./frameworks";
import { isComponent, type Page } from "./nav";
import { note, parts } from "./props";
import {
  chain,
  hasFiles,
  item,
  type Kit,
  needs,
  packages,
  reactReady,
  sdk,
} from "./registry";
import { CLI, SITE_URL } from "./site";
import { colours, themeFile } from "./theme";

/** The kits a page is written out for. A component has a page of its own for React. */
export const markdownKits = (page: Page): Kit[] =>
  isComponent(page) ? ["astro", "react"] : ["astro"];

/** Where a page's Markdown lives. */
export const markdownHref = (page: Page, kit: Kit = "astro") =>
  `/docs/${page.id}${kit === "react" ? ".react" : ""}.md`;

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
    if (kit === "astro") return fence("astro", demoSource(name));
    const react = reactDemo(name);
    if (react?.source) return fence("tsx", react.source);
    return react
      ? `No React code yet: this example also uses ${react.missing?.join(", ")}, which has no React version.`
      : `Written for Astro, as this component has no React version yet:\n\n${fence("astro", demoSource(name))}`;
  },
  PackageCommand(tag) {
    const run = attribute(tag, "run");
    const uiSdk = attribute(tag, "uiSdk");
    const add = uiSdk ? sdk(uiSdk) : attribute(tag, "add");
    return fence("bash", run ? `npx ${CLI} ${run}` : `npm install ${add}`);
  },
  Prompt: (tag) =>
    fence(
      "md",
      prompt(attribute(tag, "item"), frameworkOf(attribute(tag, "framework"))),
    ),
  Install(tag, kit) {
    const name = attribute(tag, "item");
    const command = fence("bash", `npx ${CLI} add ${name}`);
    if (!hasFiles(name, kit))
      return `There is no React version yet. This command prints the steps for a coding agent:\n\n${command}`;
    const files = chain(name, kit).flatMap((n) => item(n, kit).files);
    const others = ported.map(
      ({ id, label }) =>
        `[${label}](${new URL(`/docs/prompts/${id}/${name}.md`, SITE_URL)})`,
    );
    return [
      command,
      `Or copy these files into \`src/\`: ${files.map((f) => `\`${f.path}\``).join(", ")}. They need these packages: ${packages(name, kit).join(", ")}.`,
      kit === "astro" &&
        `This page is for Astro. [The same page for React](${new URL(`/docs/components/${name}.react.md`, SITE_URL)}). In other frameworks the command prints the steps for a coding agent: ${others.join(", ")}.`,
    ]
      .filter(Boolean)
      .join("\n\n");
  },
  ReactReady: () =>
    reactReady
      .map(
        ({ name, title }) =>
          `- [${title}](${new URL(`/docs/components/${name}.md`, SITE_URL)})`,
      )
      .join("\n"),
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
    const found = parts(name, hasFiles(name, kit) ? kit : "astro");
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
  Dependencies(tag, kit) {
    const name = attribute(tag, "item");
    const files = hasFiles(name, kit) ? kit : "astro";
    return `Builds on: ${needs(name, files).join(", ")}.\n\nPackages: ${packages(name, files).join(", ")}.`;
  },
};

/** The page as Markdown, with each docs component written out. */
export function markdown(page: Page, kit: Kit = "astro") {
  const all = !isComponent(page);
  // Code is left as written: only the tags in the prose stand for something.
  const body = (page.body ?? "")
    .replace(/<For ([^>]*)>\n([\s\S]*?)<\/For>\n/g, (_, tag, text) => {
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
