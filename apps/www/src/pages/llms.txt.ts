/** The docs as a list of Markdown pages, for coding agents: https://llmstxt.org */
import type { APIRoute } from "astro";
import { portedNames } from "../lib/frameworks";
import { markdownHref } from "../lib/markdown";
import { navigation } from "../lib/nav";
import { NAME } from "../lib/site";

export const GET: APIRoute = async ({ site }) => {
  const groups = (await navigation()).map(({ name, pages }) =>
    [
      `## ${name}`,
      "",
      ...pages.map(
        (page) =>
          `- [${page.data.title}](${new URL(markdownHref(page), site)}): ${page.data.description}`,
      ),
    ].join("\n"),
  );
  return new Response(
    `# ${NAME}

> Accessible UI components that you copy into your project. The source is Astro. Each component page has steps for rebuilding it in ${portedNames("disjunction")}.

${groups.join("\n\n")}
`,
  );
};
