// @ts-check

import { fileURLToPath } from "node:url";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { SITE_URL } from "./src/lib/site.ts";
import { SOON } from "./src/lib/soon.ts";

/**
 * The docs read the kit and its registry with import.meta.glob. Both are outside this app, where
 * Vite does not look for new files, so a new component would be missing until a restart.
 * @type {NonNullable<import("astro").ViteUserConfig["plugins"]>[number]}
 */
const watchKit = {
  name: "watch-kit",
  configureServer(server) {
    server.watcher.add(
      ["../../registry", "../../packages/components/src"].map((path) =>
        fileURLToPath(new URL(path, import.meta.url)),
      ),
    );
  },
};

export default defineConfig({
  site: SITE_URL,
  integrations: [
    mdx(),
    // The files behind the Manual tab are not pages, and what comes soon is not one yet.
    sitemap({
      filter: (page) =>
        !page.includes("/docs/files/") &&
        !SOON.some(({ href }) => page === `${SITE_URL}${href}/`),
    }),
  ],
  markdown: {
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },
  vite: {
    plugins: [tailwindcss(), watchKit],
    // The React demos are shown as code here, never run, so there is no React to prepare.
    optimizeDeps: { exclude: ["react"] },
  },
});
