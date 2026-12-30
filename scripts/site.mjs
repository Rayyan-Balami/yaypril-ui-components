/** The built docs site for a browser that a script drives, with no server to start. */
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = fileURLToPath(new URL("../apps/www/dist", import.meta.url));
export const ORIGIN = "http://yaypril.test";

/** Answers a request that Playwright caught with the file the site has for it. */
export function serve(route) {
  const { pathname } = new URL(route.request().url());
  // Vercel adds its analytics scripts when it hosts the site.
  if (pathname.startsWith("/_vercel/"))
    return route.fulfill({ contentType: "text/javascript", body: "" });
  const file = join(SITE, decodeURIComponent(pathname));
  if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
  const stats = statSync(file);
  return route.fulfill({
    path: stats.isDirectory() ? join(file, "index.html") : file,
    // As a host does: the emoji picker asks for it to know when its data changed.
    headers: { etag: `"${stats.size}-${stats.mtimeMs}"` },
  });
}
