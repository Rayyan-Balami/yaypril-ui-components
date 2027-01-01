/**
 * Makes the link preview picture of every page: its name and description, beside some of its code
 * and what that makes, a component's first example or the logo of a guide's framework. Run it with
 * `pnpm og` after changing how a component looks. The pictures are kept in the repository, so
 * building the site needs no browser.
 */
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { codeToHtml } from "shiki";
import { NAME } from "../apps/www/src/lib/site.ts";
import { ORIGIN, SITE, serve } from "./site.mjs";

const WWW = fileURLToPath(new URL("../apps/www", import.meta.url));
const PUBLIC = join(WWW, "public");
/** The room for the example in its window, in pixels of the picture. */
const AREA = { width: 496, height: 390 };
/** The width an example is laid out in. Tried in turn, until nothing has to scroll. */
const WIDTHS = [320, 380, 480, 620];
/** On a smaller screen this one is closed. */
const WIDE = { sidebar: [780] };
/** Then it is enlarged to fill the room, up to this much. */
const LARGEST = 4;
/** One that would be smaller than this is too tall, and runs off the bottom edge instead. */
const SMALLEST = 1.25;
/** How wide that one is, so most of it still shows. */
const CUT_WIDTH = 350;
/** Closed, these are only a button. */
const OPENED = {
  "alert-dialog": "click",
  combobox: "click",
  "date-picker": "click",
  dialog: "click",
  drawer: "click",
  menu: "click",
  popover: "click",
  select: "click",
  toast: "click",
  tooltip: "hover",
};
/** The component shown for a page that is not about one, a different one each. */
const SAMPLES = {
  "/": "lightbox",
  "/docs/": "date-picker",
  "/docs/commands/": "menu",
  "/docs/components/": "command",
  "/docs/faq/": "accordion",
  "/docs/hooks/": "toast",
  "/docs/installation/": "card",
  "/docs/shadcn-ui/": "select",
  "/docs/theming/": "calendar",
};
/** As many lines of code as fit in the window. */
const LINES = 14;
/** The code shown for a guide: our Image component in its framework, or what the command prints. */
const GUIDES = {
  "/docs/angular/": "./og/angular/image.ts",
  "/docs/astro/": "../packages/components/src/components/ui/image/Image.astro",
  "/docs/installation/": "./og/installation/Terminal",
  "/docs/react/": "./og/react/image.tsx",
  "/docs/solid/": "./og/solid/image.tsx",
  "/docs/svelte/": "./og/svelte/Image.svelte",
  "/docs/vue/": "./og/vue/Image.vue",
};
/** These are placed against the screen, not their button, which is left out. */
const ALONE = new Set(["alert-dialog", "dialog", "drawer", "toast"]);

const browser = await chromium.launch();

/** A page of the built site, with no server to start. */
async function open(path, options) {
  const page = await browser.newPage({ reducedMotion: "reduce", ...options });
  // The calendar opens on today: keep that the same in every run.
  await page.clock.setFixedTime("2026-12-15T10:00:00");
  // The site is dark until told otherwise. Light stands out against the code.
  await page.addInitScript(() => localStorage.setItem("theme", "light"));
  await page.route("**/*", serve);
  await page.goto(ORIGIN + path, { waitUntil: "networkidle" });
  return page;
}

/** Runs in the page: where the example is, with what it opened, and whether any of it has to scroll. */
function measure(stage, { opened, alone }) {
  const visible = (el) => {
    const { x, y, width, height } = el.getBoundingClientRect();
    return width > 1 && height > 1 && x < innerWidth && y < innerHeight;
  };
  const popups = [
    ...document.querySelectorAll("[data-slot$='-content'], [data-slot=toast]"),
  ].filter((el) => {
    if (!opened || !visible(el)) return false;
    const { x, y, width, height } = el.getBoundingClientRect();
    return el.contains(
      document.elementFromPoint(x + width / 2, y + height / 2),
    );
  });
  const inside = [...stage.querySelectorAll("*")].filter(visible);
  const scrolls = [
    ...inside,
    ...popups.flatMap((el) => [el, ...el.querySelectorAll("*")]),
  ].some((el) => {
    const { overflowX, overflowY } = getComputedStyle(el);
    const can = /auto|scroll/;
    return (
      (can.test(overflowX) && el.scrollWidth > el.clientWidth + 1) ||
      (can.test(overflowY) && el.scrollHeight > el.clientHeight + 1)
    );
  });
  const boxes = (alone ? popups : [...inside, ...popups]).map((el) =>
    el.getBoundingClientRect(),
  );
  const x = Math.max(0, Math.min(...boxes.map((box) => box.left)) - 1);
  const y = Math.max(0, Math.min(...boxes.map((box) => box.top)) - 1);
  const right = Math.max(...boxes.map((box) => box.right)) + 1;
  const bottom = Math.max(...boxes.map((box) => box.bottom)) + 1;
  return {
    scrolls,
    clip: {
      x,
      y,
      width: Math.min(innerWidth, right) - x,
      height: Math.min(innerHeight, bottom) - y,
    },
  };
}

/** Runs in the page: a row too long for any width keeps its last few items, the ones that fit. */
async function keepWhole(stage) {
  const row = [...stage.querySelectorAll("*")].find(
    (el) => el.scrollWidth > el.clientWidth + 1,
  );
  // One that scrolls down is meant to.
  if (!row) return;
  row.style.maxWidth = "332px";
  // The fade that says there is more: nothing is left to scroll to.
  row.style.maskImage = "none";
  row.scrollTo({ left: row.scrollWidth, behavior: "instant" });
  // Its pictures load as they come into view, and fade in.
  await new Promise((resolve) => setTimeout(resolve, 700));
  const { left } = row.getBoundingClientRect();
  for (const item of [...row.children]) {
    // An item with no box of its own is as large as what is in it. A hidden one has none at all.
    const box = [item, ...item.querySelectorAll("*")].find(
      (el) => el.getClientRects().length,
    );
    if (box?.getBoundingClientRect().left < left) item.remove();
  }
}

/** The first example of a component, as large as fits. */
async function photograph(path) {
  const name = path.split("/").at(-2);
  const action = OPENED[name];
  const alone = ALONE.has(name);
  // On a phone a dialog stacks its buttons.
  const widths = alone ? [640] : (WIDE[name] ?? WIDTHS);
  for (const width of widths) {
    const page = await open(path, {
      deviceScaleFactor: 4,
      viewport: { width, height: 520 },
    });
    const stage = page.locator("[data-slot=tabs-panel] > div").first();
    // Over the rest of the page, which stays as it is. A popup needs the room below its trigger.
    await stage.evaluate((el, top) => {
      el.style.cssText = `position:fixed;inset:0;z-index:40;border:0;border-radius:0;padding:24px;background:#fefefe;${top ? "align-content:start" : ""}`;
    }, action && !alone);
    if (action) {
      await stage.locator("button, input").first()[action]();
      await page.waitForTimeout(700);
    }
    // Without what is behind it, which would show at the corners, and no wider than it needs.
    if (alone)
      await page.addStyleTag({
        content:
          "[data-slot$=-backdrop] { display: none !important } [data-slot=tabs-panel] > div > * { visibility: hidden } [data-slot$=dialog-content], [data-slot=drawer-content], [data-slot=toast] { visibility: visible } [data-slot$=dialog-content], [data-slot=drawer-content] { max-width: 340px }",
      });
    const target = { opened: Boolean(action), alone };
    let { scrolls, clip } = await stage.evaluate(measure, target);
    if (scrolls && width !== widths.at(-1)) {
      await page.close();
      continue;
    }
    if (scrolls) {
      await stage.evaluate(keepWhole);
      ({ clip } = await stage.evaluate(measure, target));
    }
    const picture = await page.screenshot({ clip });
    await page.close();
    const across = Math.min(LARGEST, AREA.width / clip.width);
    const whole = Math.min(across, AREA.height / clip.height);
    const isCut = whole < Math.min(across, SMALLEST);
    // A drawer rests on the bottom edge, as it does on a screen.
    const edge = name === "drawer" ? "rests" : isCut ? "cut" : "";
    const scale = edge ? CUT_WIDTH / clip.width : whole;
    return `<img class="${edge}" width="${clip.width * scale}" src="data:image/png;base64,${picture.toString("base64")}">`;
  }
}

const home = await open("/");
/** The logo of each framework, by the page of its guide. */
const logos = Object.fromEntries(
  await home
    .locator("nav[aria-label=Frameworks] a")
    .evaluateAll((links) =>
      links.map((link) => [
        `${link.getAttribute("href")}/`,
        link.querySelector("svg").outerHTML,
      ]),
    ),
);
await home.close();

const font = readFileSync(
  join(
    WWW,
    "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  ),
).toString("base64");
const mark = readFileSync(join(WWW, "src/assets/logo.svg"), "utf8");
const mono = readFileSync(
  join(
    WWW,
    "node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  ),
).toString("base64");
const dots = readFileSync(join(PUBLIC, "dots.svg")).toString("base64");
/** The fonts, weights, spacing and colours are the site's own, from its headings and dark theme. */
const style = `<style>
  @font-face { font-family: Geist; font-weight: 100 900; src: url(data:font/woff2;base64,${font}) }
  @font-face { font-family: Mono; font-weight: 100 800; src: url(data:font/woff2;base64,${mono}) }
  * { box-sizing: border-box; margin: 0 }
  body { --background: oklch(0.145 0 0); position: relative; width: 1200px; height: 630px; overflow: hidden;
    color: oklch(0.985 0 0); background: var(--background);
    font: 600 34px/1 Geist; letter-spacing: -0.025em; -webkit-font-smoothing: antialiased }
  .dots { position: absolute; inset: 0; background: oklch(1 0 0 / 11%); mask: url(data:image/svg+xml;base64,${dots}) }
  h1 { margin-inline-end: -36px; font-size: 68px; font-weight: 600; line-height: 1; letter-spacing: -0.025em }
  p { font-size: 26px; font-weight: 400; line-height: 1.4; letter-spacing: -0.01em;
    color: oklch(0.708 0 0); text-wrap: pretty }
  .brand { display: flex; align-items: center; gap: 0.35em }
  .brand svg { width: 1.2em; height: 1.2em }
  .side { position: absolute; inset: 60px auto 60px 60px; width: 440px;
    display: flex; flex-direction: column; gap: 22px }
  .side .brand { margin-bottom: auto }
  .logos { display: flex; gap: 20px; margin-top: 8px }
  .logos svg { width: 34px; height: 34px }
  .window { position: absolute; border-radius: 16px; overflow: hidden }
  .code { left: 548px; top: 60px; width: 560px; height: 440px;
    background: oklch(0.13 0 0); border: 1px solid oklch(1 0 0 / 10%) }
  .code header { display: flex; justify-content: space-between; align-items: center; height: 52px;
    margin: 0 24px; border-bottom: 1px solid oklch(1 0 0 / 12%);
    font-size: 18px; font-weight: 400; letter-spacing: 0; color: oklch(0.708 0 0) }
  .rings { width: 52px; height: 12px; fill: none; stroke: oklch(1 0 0 / 35%); stroke-width: 1.5 }
  .code pre { padding: 18px 24px; font: 400 18px/1.65 Mono; tab-size: 2; letter-spacing: 0; color: #e1e4e8 }
  .code pre span { color: var(--shiki-dark) !important }
  .result { right: 44px; bottom: 60px; min-width: 420px; min-height: 230px; padding: 32px;
    display: grid; place-items: center; color: #171717; background: #fefefe }
  /* Runs off the bottom edge. */
  .result:has(.cut) { top: 116px; bottom: -20px; place-items: start center }
  .result:has(.rests) { bottom: 0; padding-bottom: 0; border-end-start-radius: 0; border-end-end-radius: 0 }
  /* Small, so the code beside it can be read. */
  .logo { min-width: 0; min-height: 0; padding: 40px }
  .logo svg { width: 160px; height: 160px }
</style>`;
const brand = `<div class="brand">${mark}${NAME}</div>`;
const row = `<div class="logos">${Object.values(logos).join("")}</div>`;
const rings = `<svg class="rings" viewBox="0 0 52 12"><circle cx="6" cy="6" r="5"/><circle cx="26" cy="6" r="5"/><circle cx="46" cy="6" r="5"/></svg>`;

/** Runs in the page: the first lines of its first example, without what comes before the markup. */
function example({ count, isHook }) {
  const lines = [
    ...document
      .querySelector("pre[data-language=tsx]")
      .querySelectorAll(".line"),
  ];
  const text = lines.map((line) => line.textContent.trim());
  const markup = text.indexOf("return (") + 1;
  // A hook is called above the markup. A short one is shown whole, from its imports.
  const start = isHook
    ? text.findIndex((line) => line.startsWith("export function"))
    : markup;
  const end = markup && !isHook ? text.indexOf(");", start) : lines.length;
  return lines
    .slice(start, Math.min(end, start + count))
    .map((line) =>
      isHook ? line.outerHTML : line.outerHTML.replace(/> {4}/, ">"),
    )
    .join("\n");
}

/** The file a guide's picture shows, without its imports and an .astro file's props, highlighted. */
async function guide(file) {
  const code = readFileSync(new URL(file, import.meta.url), "utf8")
    .replace(/^---\n.*?\n---\n/s, "")
    .replace(/^(\s*import .*|\{\/\*.*)\n+/gm, "")
    .trim();
  return codeToHtml(code.split("\n").slice(0, LINES).join("\n"), {
    lang: extname(file).slice(1) || "bash",
    themes: { light: "github-light", dark: "github-dark" },
    structure: "inline",
  });
}

/** Draws the picture of one page of the site. */
async function draw(path) {
  const page = await open(path);
  const title = (await page.locator("h1").first().textContent()).trim();
  const description = `<p>${await page.locator("h1 ~ p, :has(> h1) ~ p").first().textContent()}</p>`;
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  const logo = logos[path];
  const hasExample = /^\/docs\/(components|hooks)\/./.test(path);
  const shown = hasExample
    ? path
    : `/docs/components/${SAMPLES[path] ?? SAMPLES["/"]}/`;
  const file = GUIDES[path];
  if (!file && shown !== path) await page.goto(ORIGIN + shown);
  const code = file
    ? await guide(file)
    : await page.evaluate(example, {
        count: LINES,
        isHook: path.startsWith("/docs/hooks/use-"),
      });
  await page.close();
  const result = logo ?? (await photograph(shown));
  const canvas = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await canvas.setContent(
    `${style}<div class="dots"></div>
    <div class="side">${brand}<h1>${title}</h1>${path === "/" ? "" : description}${logo ? "" : row}</div>
    <div class="window code"><header>${file ? basename(file) : `${shown.split("/").at(-2)}.tsx`}${rings}</header><pre>${code}</pre></div>
    <div class="window result${logo ? " logo" : ""}">${result}</div>`,
  );
  await canvas.evaluate(() => document.fonts.ready);
  const target = join(PUBLIC, new URL(image).pathname);
  mkdirSync(dirname(target), { recursive: true });
  await canvas.screenshot({ path: target });
  await canvas.close();
}

rmSync(join(PUBLIC, "og"), { recursive: true, force: true });
const sitemap = readFileSync(join(SITE, "sitemap-0.xml"), "utf8");
const queue = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(
  ([, url]) => new URL(url).pathname,
);
console.log(`Drawing ${queue.length} pictures.`);
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let path = queue.shift(); path; path = queue.shift()) await draw(path);
  }),
);
await browser.close();
