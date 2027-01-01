/**
 * Every React demo, built from the files in registry/react as a project gets them, rendered on a
 * server and hydrated in the browser. A page is /<component>/<Demo>.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { build } from "vite";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const DEMOS = join(ROOT, "apps/www/src/demos");
const PUBLIC = join(ROOT, "apps/www/public");
const REGISTRY = join(ROOT, "registry/react");
/** A secure origin, as a site has: the emoji picker needs one. */
export const ORIGIN = "https://react.test";

/** The demos of each component and hook, by name. */
export const demos = new Map(
  readdirSync(DEMOS)
    .map((name) => [
      name,
      readdirSync(join(DEMOS, name))
        .filter((file) => file.endsWith(".tsx"))
        .map((file) => file.slice(0, -4)),
    ])
    .filter(([, files]) => files.length),
);

const GALLERY = `import { Toaster } from "@/components/ui/toast";
import { demos } from "./demos";

export function Gallery({ path }: { path: string }) {
  const [, name = "", demo = ""] = path.split("/");
  const Demo = demos[name][demo];
  return (
    <>
      <main className="flex flex-col items-center gap-4 p-8">
        <Demo />
      </main>
      {/* Where the layout of a project has it. */}
      <Toaster />
    </>
  );
}
`;

const CLIENT = `import "./styles/gallery.css";
import { hydrateRoot } from "react-dom/client";
import { Gallery } from "./gallery";

hydrateRoot(document.getElementById("root")!, <Gallery path={location.pathname} />, {
  onRecoverableError: (error) => console.error(String(error)),
});
document.documentElement.dataset.hydrated = "";
`;

const SERVER = `import { renderToString } from "react-dom/server";
import { Gallery } from "./gallery";

export const render = (path: string) => renderToString(<Gallery path={path} />);
`;

/** One demo file exports one component. */
const demoList = () => {
  const imports = [];
  const entries = [];
  let n = 0;
  for (const [name, files] of demos) {
    const rows = files.map((demo) => {
      imports.push(
        `import * as D${n} from "${join(DEMOS, name, `${demo}.tsx`)}";`,
      );
      return `${JSON.stringify(demo)}: Object.values(D${n++})[0] as React.ComponentType`;
    });
    entries.push(`${JSON.stringify(name)}: { ${rows.join(", ")} },`);
  }
  return `import type * as React from "react";
${imports.join("\n")}

export const demos: Record<string, Record<string, React.ComponentType>> = {
${entries.join("\n")}
};
`;
};

/** Writes the registry's files and the entries into `home`, and builds both sides. */
export async function buildGallery() {
  // In node_modules, so git and the linter leave it alone and packages are found.
  const home = join(ROOT, "packages/components/node_modules/.react-gallery");
  rmSync(home, { recursive: true, force: true });
  const put = (path, content) => {
    mkdirSync(dirname(join(home, path)), { recursive: true });
    writeFileSync(join(home, path), content);
  };
  for (const file of readdirSync(REGISTRY)) {
    if (file === "index.json") continue;
    for (const { path, content } of JSON.parse(
      readFileSync(join(REGISTRY, file), "utf8"),
    ).files)
      put(path, content);
  }
  put(
    "styles/gallery.css",
    `@import "./globals.css";\n@source "../components";\n@source "${DEMOS}/**/*.tsx";\n`,
  );
  put("demos.ts", demoList());
  put("gallery.tsx", GALLERY);
  put("client.tsx", CLIENT);
  put("server.tsx", SERVER);

  const shared = {
    configFile: false,
    root: home,
    logLevel: "error",
    // Development React says what is wrong: keys, hydration, props on the wrong element.
    mode: "development",
    define: { "process.env.NODE_ENV": '"development"' },
    oxc: { jsx: { runtime: "automatic", development: false } },
    resolve: { alias: { "@": home }, dedupe: ["react", "react-dom"] },
  };
  await build({
    ...shared,
    plugins: [tailwindcss()],
    build: {
      outDir: "dist",
      minify: false,
      chunkSizeWarningLimit: 100_000,
      rolldownOptions: {
        input: join(home, "client.tsx"),
        output: {
          entryFileNames: "client.js",
          assetFileNames: "[name][extname]",
        },
      },
    },
  });
  await build({
    ...shared,
    ssr: { noExternal: true },
    build: {
      ssr: join(home, "server.tsx"),
      outDir: "server",
      minify: false,
      rolldownOptions: { output: { entryFileNames: "server.mjs" } },
    },
  });
  process.env.NODE_ENV = "development";
  const { render } = await import(
    pathToFileURL(join(home, "server/server.mjs")).href
  );
  return { dist: join(home, "dist"), render };
}

/** Answers a browser's requests from the built gallery, for `page.route`. */
export const serveGallery =
  ({ dist, render }) =>
  (route) => {
    const { pathname } = new URL(route.request().url());
    const file = [join(dist, pathname), join(PUBLIC, pathname)].find(
      (path) => extname(path) && existsSync(path),
    );
    if (file)
      return route.fulfill({
        path: file,
        // As a host sends one: the emoji picker asks for it.
        headers: { etag: `"${statSync(file).size}"` },
      });
    if (extname(pathname)) return route.fulfill({ status: 404, body: "" });
    const css = readdirSync(dist).filter((name) => name.endsWith(".css"));
    return route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>React</title>${css
        .map((name) => `<link rel="stylesheet" href="/${name}">`)
        .join(
          "",
        )}</head><body><div id="root">${render(pathname)}</div><script type="module" src="/client.js"></script></body></html>`,
    });
  };
