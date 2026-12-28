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

> Free, accessible UI components that you copy into your project and own. Astro projects add them with a command, as .astro files. For ${portedNames("conjunction")}, each component page has a prompt that a coding agent follows to rebuild it. Styled with Tailwind CSS 4. MIT license.

${groups.join("\n\n")}
`,
  );
};
