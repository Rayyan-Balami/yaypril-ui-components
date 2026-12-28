// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ui.yaypril.com",
  integrations: [
    mdx(),
    // The files behind the Manual tab are not pages.
    sitemap({ filter: (page) => !page.includes("/docs/files/") }),
  ],
  markdown: {
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
