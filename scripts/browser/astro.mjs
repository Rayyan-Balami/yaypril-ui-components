/** Opens the built docs in a real browser, for the tests of the Astro components and the site. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { after, before } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { ORIGIN, serve } from "../site.mjs";

export const ROOT = fileURLToPath(new URL("../..", import.meta.url));

const SDK = dirname(
  createRequire(join(ROOT, "packages/components/package.json")).resolve(
    "@ui-sdk/core",
  ),
);

/** The SDK's own modules, for its testing tools. The one alias in them means nothing to a browser. */
export const serveSdk = (route) => {
  const { pathname } = new URL(route.request().url());
  return route.fulfill({
    contentType: "text/javascript",
    body: readFileSync(
      join(SDK, pathname.slice("/__sdk/".length)),
      "utf8",
    ).replaceAll(/(["'])#dev\1/g, '"/__sdk/foundation/kernel/dev.js"'),
  });
};

export let browser;

before(async () => {
  browser = await chromium.launch();
});

after(() => browser?.close());

/** Chooses a framework before the page loads. What the page itself chooses later stays. */
export const chooseFramework = (page, framework) =>
  page.addInitScript((id) => {
    if (!localStorage.getItem("framework"))
      localStorage.setItem("framework", id);
  }, framework);

/**
 * A fresh docs page of one component. `demos` is its live examples, so a test never matches the
 * site's own chrome or the code tabs. They are in Astro, unless `framework` says otherwise. Any
 * error on the page fails the test that asked for it.
 */
export async function open(name, options = {}) {
  const { framework = "astro", ...rest } = options;
  const page = await browser.newPage({ reducedMotion: "reduce", ...rest });
  await chooseFramework(page, framework);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(`${ORIGIN}/**`, serve);
  await page.route(`${ORIGIN}/__sdk/**`, serveSdk);
  await page.goto(`${ORIGIN}/docs/components/${name}`, {
    waitUntil: "networkidle",
  });
  return {
    page,
    errors,
    demos: page.locator("article [data-pagefind-ignore]"),
    async done() {
      assert.deepEqual(errors, []);
      await page.close();
    },
  };
}

/** Fails with the list of problems when `element` breaks the WAI-ARIA pattern. */
export const checkPattern = (element, pattern) =>
  element.evaluate(async (el, name) => {
    const testing = await import("/__sdk/testing.js");
    await testing.checkPattern(el, name);
  }, pattern);

/** A page of the site that is not about one component. */
export async function openPage(path) {
  const opened = await open("button");
  await opened.page.goto(`${ORIGIN}${path}`);
  return opened;
}

/** What matched a search is bold in the text's own colour, not the browser's yellow. */
export async function assertBold(mark) {
  await mark.first().waitFor();
  const style = await mark.first().evaluate((el) => {
    const { backgroundColor, color, fontWeight } = getComputedStyle(el);
    const parent = getComputedStyle(el.parentElement).color;
    return { backgroundColor, fontWeight, inherits: color === parent };
  });
  assert.deepEqual(style, {
    backgroundColor: "rgba(0, 0, 0, 0)",
    fontWeight: "600",
    inherits: true,
  });
}
