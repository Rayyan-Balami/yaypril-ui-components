/** The Markdown twin of a docs page, for "Copy page" and for agents. */
import { demoSource } from "./demos";
import { frameworkOf, ported, portedNames, prompt } from "./frameworks";
import type { Page } from "./nav";
import { note, parts } from "./props";
import { chain, item, needs, packages } from "./registry";

const [example] = ported;

/** Where a page's Markdown lives. */
export const markdownHref = (page: Page) => `/docs/${page.id}.md`;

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

const writers: Record<string, (tag: string) => string> = {
  Demo: (tag) => fence("astro", demoSource(attribute(tag, "name"))),
  PackageCommand(tag) {
    const run = attribute(tag, "run");
    return fence(
      "bash",
      run ? `npx ${run}` : `npm install ${attribute(tag, "add")}`,
    );
  },
  Prompt: (tag) =>
    fence(
      "md",
      prompt(attribute(tag, "item"), frameworkOf(attribute(tag, "framework"))),
    ),
  Install(tag) {
    const name = attribute(tag, "item");
    const files = chain(name).flatMap((n) => item(n).files);
    return [
      "In Astro:",
      fence("bash", `npx yaypril@latest add ${name}`),
      `Or copy these files into \`src/\`: ${files.map((f) => `\`${f.path}\``).join(", ")}.`,
      `For ${portedNames("conjunction")}, hand a coding agent this, with the framework's name in place of ${example.label}:`,
      fence("md", prompt(name, example)),
    ].join("\n\n");
  },
  Table: (tag) => table(list(tag, "head"), list(tag, "rows")),
  PropsTable(tag) {
    const found = parts(attribute(tag, "component"));
    const sections = found.map((part) =>
      [
        `### ${part.name}`,
        part.inherits.length
          ? `Also accepts ${[...new Set(part.inherits)].join(", ")}.`
          : "",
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
  Dependencies(tag) {
    const name = attribute(tag, "item");
    const deps = Object.entries(packages(name)).map(([p, v]) => `${p}@${v}`);
    return `Builds on: ${needs(name).join(", ")}.\n\nPackages: ${deps.join(", ")}.`;
  },
};

/** The page as Markdown, with each docs component written out. */
export function markdown(page: Page) {
  // Code is left as written: only the tags in the prose stand for something.
  const body = (page.body ?? "")
    .split(/(```[\s\S]*?```|`[^`\n]*`)/)
    .map((chunk, i) =>
      i % 2
        ? chunk
        : chunk.replace(/<([A-Z]\w*)\b[\s\S]*?\/>/g, (tag, name) => {
            const write = writers[name];
            if (!write)
              throw new Error(`No Markdown for <${name}> in ${page.id}`);
            return write(tag);
          }),
    )
    .join("");
  return `# ${page.data.title}\n\n${page.data.description}\n\n${body.trim()}\n`;
}
