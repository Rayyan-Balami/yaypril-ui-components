/** The built docs site for a browser that a script drives, with no server to start. */
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = fileURLToPath(new URL("../apps/www/dist", import.meta.url));
export const ORIGIN = "http://yaypril.test";

/** Answers a request that Playwright caught with the file the site has for it. */
export function serve(route) {
  const { pathname } = new URL(route.request().url());
  const file = join(SITE, decodeURIComponent(pathname));
  if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
  return route.fulfill({
    path: statSync(file).isDirectory() ? join(file, "index.html") : file,
  });
}
