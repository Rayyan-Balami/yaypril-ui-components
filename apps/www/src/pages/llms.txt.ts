/** The docs as a list of Markdown pages, for coding agents: https://llmstxt.org */
import type { APIRoute } from "astro";
import { portedNames } from "../lib/frameworks";
import { markdownHref } from "../lib/markdown";
import { navigation } from "../lib/nav";
import { CLI, NAME } from "../lib/site";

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

> Beautiful, accessible UI components and hooks for React and Astro, ready to copy into your project. They are free, and the code is yours to change. To add one, run "npx ${CLI} add <name>" in the project. In React it copies one file for each. In Astro it copies the .astro files. In ${portedNames} it prints the steps for you to rebuild it. Styled with Tailwind CSS 4. MIT license.
>
> The pages of components and hooks are for React. For Astro, put .astro before .md, as in /docs/components/button.astro.md.

${groups.join("\n\n")}
`,
  );
};
