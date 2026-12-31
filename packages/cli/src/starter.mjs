/** The first page of an empty Astro project, the same as in the docs' Astro guide. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

/** The components the page uses. */
export const STARTER = ["button", "theme-toggle"];

export const FILES = {
  "src/layouts/Layout.astro": `---
import "@/styles/globals.css";
import ThemeToggle from "@/components/ui/theme-toggle/ThemeToggle.astro";
import ThemeToggleScript from "@/components/ui/theme-toggle/ThemeToggleScript.astro";

const { title } = Astro.props;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
    <ThemeToggleScript />
  </head>
  <body>
    <ThemeToggle class="fixed end-4 top-4" />
    <slot />
  </body>
</html>
`,
  "src/pages/index.astro": `---
import Button from "@/components/ui/button/Button.astro";
import Layout from "@/layouts/Layout.astro";
---

<Layout title="Home">
  <main class="grid min-h-dvh place-items-center">
    <Button>Save</Button>
  </main>
</Layout>
`,
};

/** The page that Astro's own `minimal` project starts with, untouched. */
const UNTOUCHED = /^---\s*---[\s\S]*<body>\s*<h1>Astro<\/h1>\s*<\/body>/;

/** Whether the project is still empty: no layout, and the page Astro made. */
export function isEmpty(dir) {
  const page = join(dir, "src/pages/index.astro");
  return (
    !existsSync(join(dir, "src/layouts")) &&
    existsSync(page) &&
    UNTOUCHED.test(readFileSync(page, "utf8"))
  );
}

/** Write the layout, and the page over the one Astro made. */
export function addStarter(dir) {
  for (const [path, text] of Object.entries(FILES)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
}
