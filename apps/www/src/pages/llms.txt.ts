/** The docs as a list of Markdown pages, for coding agents: https://llmstxt.org */
import type { APIRoute } from "astro";
import { ported, portedNames } from "../lib/frameworks";
import { markdownHref } from "../lib/markdown";
import { navigation } from "../lib/nav";
import { CLI, NAME } from "../lib/site";

const others = ported.filter(({ id }) => id !== "react");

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

> Free, accessible UI components that you copy into your project and own. To add one, run "npx ${CLI} add <name>" in the project. In Astro it copies the .astro files. In React it copies one .tsx file, if the component has a React version. Otherwise, and in ${portedNames("conjunction", others)}, it prints the steps for you to rebuild it. Styled with Tailwind CSS 4. MIT license.

${groups.join("\n\n")}
`,
  );
};
