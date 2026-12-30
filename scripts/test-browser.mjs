/**
 * Behaviour and WAI-ARIA pattern tests of the kit's own interactive components, in a real
 * browser against the built component pages. Run by `pnpm test:browser`, which builds first.
 * Once per machine: `pnpm exec playwright install chromium`.
 */
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { SITE_URL } from "../apps/www/src/lib/site.ts";
import { ORIGIN, SITE, serve } from "./site.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SDK = dirname(
  createRequire(join(ROOT, "packages/components/package.json")).resolve(
    "@ui-sdk/core",
  ),
);
/** The SDK's own modules, for its testing tools. The one alias in them means nothing to a browser. */
const serveSdk = (route) => {
  const { pathname } = new URL(route.request().url());
  return route.fulfill({
    contentType: "text/javascript",
    body: readFileSync(
      join(SDK, pathname.slice("/__sdk/".length)),
      "utf8",
    ).replaceAll(/(["'])#dev\1/g, '"/__sdk/foundation/kernel/dev.js"'),
  });
};

let browser;
before(async () => {
  browser = await chromium.launch();
});
after(() => browser?.close());

/**
 * A fresh docs page of one component. `demos` is its live examples, so a test never matches the
 * site's own chrome or the code tabs. Any error on the page fails the test that asked for it.
 */
async function open(name, options = {}) {
  const page = await browser.newPage({ reducedMotion: "reduce", ...options });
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
const checkPattern = (element, pattern) =>
  element.evaluate(async (el, name) => {
    const testing = await import("/__sdk/testing.js");
    await testing.checkPattern(el, name);
  }, pattern);

/** The lightboxes that hold at least three items. */
const lightboxGroup = (page, demos) =>
  demos
    .locator("yp-lightbox")
    .filter({ has: page.locator("yp-lightbox-trigger").nth(2) });

/** A page of the site that is not about one component. */
async function openPage(path) {
  const opened = await open("button");
  await opened.page.goto(`${ORIGIN}${path}`);
  return opened;
}

/** What matched a search is bold in the text's own colour, not the browser's yellow. */
async function assertBold(mark) {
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

test("image: fades in once loaded", async () => {
  const { demos, done } = await open("image");
  const image = demos.locator('img[data-slot="image"]').first();
  await image.scrollIntoViewIfNeeded();
  await demos.locator('img[data-slot="image"][data-loaded]').first().waitFor();
  await done();
});

test("theme toggle: a click goes to the next theme and remembers it", async () => {
  const { page, demos, done } = await open("theme-toggle");
  const button = demos.locator("yp-theme-toggle button").first();
  const theme = async () => [
    await page.evaluate(() => localStorage.getItem("theme")),
    await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    ),
    // Each has an icon of its own, and only that one shows.
    await button.locator("svg:visible").count(),
    await button.locator("svg:visible").innerHTML(),
  ];
  // The site's defaultTheme, on a device set to light.
  const dark = await theme();
  assert.deepEqual(dark.slice(0, 3), [null, true, 1]);
  await button.click();
  const light = await theme();
  assert.deepEqual(light.slice(0, 3), ["light", false, 1]);
  await button.press("Enter");
  const system = await theme();
  assert.deepEqual(system.slice(0, 3), ["system", false, 1]);
  assert.equal(new Set([dark[3], light[3], system[3]]).size, 3);
  await page.reload({ waitUntil: "networkidle" });
  assert.deepEqual(await theme(), system);
  // The browser tells the page about it a moment later.
  await page.emulateMedia({ colorScheme: "dark" });
  await page.waitForFunction(() =>
    document.documentElement.classList.contains("dark"),
  );
  await button.click();
  assert.deepEqual(await theme(), ["dark", true, 1, dark[3]]);
  await demos.getByRole("button", { name: "Use light" }).click();
  assert.deepEqual(await theme(), light);
  await done();
});

test("code block: Show more is a disclosure", async () => {
  const { page, demos, done } = await open("code-block");
  const block = demos
    .locator("yp-code-block")
    .filter({ has: page.locator("yp-code-block-expand") })
    .first();
  await block.scrollIntoViewIfNeeded();
  await checkPattern(block.locator("yp-code-block-expand"), "disclosure");
  await done();
});

test("code block: only an overflowing one takes focus", async () => {
  const { demos, done } = await open("code-block");
  const content = demos.locator("yp-code-block-content").first();
  assert.equal(await demos.locator("pre[tabindex]").count(), 0);
  await content.evaluate((el) => {
    el.style.width = "80px";
  });
  await demos
    .locator("yp-code-block-content[tabindex='0']")
    .first()
    .waitFor({ state: "attached" });
  await content.evaluate((el) => {
    el.style.width = "4000px";
  });
  await content.and(demos.locator(":not([tabindex])")).waitFor();
  await done();
});

test("heatmap: keys read cells, the legend pins a level", async () => {
  const { page, demos, done } = await open("heatmap");
  const heatmap = demos.locator("yp-heatmap[interactive]").first();
  const grid = heatmap.locator("yp-heatmap-grid");
  const readout = heatmap.locator("yp-heatmap-readout");
  await grid.focus();
  await page.keyboard.press("Home");
  await assert.doesNotReject(
    heatmap.locator("yp-heatmap-readout[data-state=open]").waitFor(),
  );
  const first = await readout.textContent();
  await page.keyboard.press("ArrowDown");
  assert.notEqual(await readout.textContent(), first);
  assert.equal(
    await heatmap.locator("yp-heatmap-cell[data-active]").count(),
    1,
  );
  await page.keyboard.press("Escape");
  assert.equal(await readout.getAttribute("data-state"), "closed");

  const step = heatmap.locator("yp-heatmap-step button").nth(2);
  await step.click();
  assert.equal(await step.getAttribute("aria-pressed"), "true");
  await heatmap.locator("yp-heatmap-cell[data-dim]").first().waitFor();
  await done();
});

test("icon: every logo on a page has its own gradients", async () => {
  const { page, done } = await open("icon");
  const broken = await page.evaluate(() =>
    [...document.querySelectorAll("svg")].flatMap((svg) =>
      [...svg.innerHTML.matchAll(/url\(#([^)]+)\)/g)]
        .map(([, id]) => id)
        // A select copies the chosen icon into its trigger, so the first one may be a twin.
        .filter(
          (id) =>
            !svg
              .querySelector(`[id="${id}"]`)
              ?.isEqualNode(document.getElementById(id)),
        ),
    ),
  );
  assert.deepEqual(broken, []);
  await done();
});

test("lightbox: a cropped picture is enlarged as it looks", async () => {
  const { page, demos, done } = await open("lightbox");
  const picture = demos.locator("img.rounded-md").first();
  await picture.scrollIntoViewIfNeeded();
  await demos.locator("img.rounded-md[data-loaded]").first().waitFor();
  await picture.evaluate((el) => {
    el.style.width = "400px";
    el.style.objectFit = "cover";
  });
  const box = await picture.boundingBox();
  await picture.click();
  await page.waitForFunction((own) => {
    const frame = [...document.querySelectorAll("yp-lightbox-frame")].find(
      (el) => el.firstElementChild,
    );
    if (!frame) return false;
    const { width, height } = frame.getBoundingClientRect();
    const fit = getComputedStyle(frame.firstElementChild).objectFit;
    return (
      fit === "cover" &&
      width > 500 &&
      Math.abs(width / height / own - 1) < 0.02
    );
  }, box.width / box.height);
  await done();
});

test("lightbox: a new item replaces the old at once, moving in from that side", async () => {
  const { page, demos, done } = await open("lightbox", {
    reducedMotion: "no-preference",
  });
  await demos.locator("yp-lightbox-trigger button").first().click();
  const content = page.locator("[data-part=content][data-shown]");
  await content.waitFor();
  await page.waitForTimeout(600);
  const frames = () =>
    content.evaluate((el) =>
      [...el.querySelectorAll("yp-lightbox-frame")].map((frame) => {
        const box = frame.getBoundingClientRect();
        return {
          x: box.left + box.width / 2 - innerWidth / 2,
          opacity: +getComputedStyle(frame).opacity,
        };
      }),
    );
  // Off the middle of the screen, for the open sidebar.
  const [{ x: middle }] = await frames();
  await page.keyboard.press("ArrowRight");
  const early = await frames();
  assert.equal(early.length, 1, "an old item is left behind");
  assert.ok(early[0].opacity >= 0.5, `it faded to ${early[0].opacity}`);
  const away = early[0].x - middle;
  assert.ok(away > -1 && away <= 30, `it was ${away}px away`);
  await page.waitForTimeout(600);
  const [settled] = await frames();
  assert.equal(settled.opacity, 1);
  const off = settled.x - middle;
  assert.ok(Math.abs(off) < 1, `it stopped ${off}px off`);
  await done();
});

test("lightbox: a swipe during the last one's momentum still counts", async () => {
  const { page, demos, done } = await open("lightbox");
  const group = lightboxGroup(page, demos).first();
  await group.locator("yp-lightbox-trigger button").first().click();
  const content = page.locator("[data-part=content][data-shown]");
  await content.waitFor();
  const moves = await content.evaluate(async (el) => {
    let count = 0;
    document.addEventListener("indexchange", () => count++, true);
    // Quick, gentle, then soft, each cutting off the coasting of the one before.
    const swipes = [
      [30, 80, 75, 70, 66, 62, 58, 54, 50, 46, 42, 39, 36, 33, 30, 27, 24],
      [2, 5, 9, 12, 14, 14, 13, 12, 11, 10, 10, 9, 9, 8, 8, 7, 7],
      [1, 3, 5, 7, 8, 8, 8, 7, 7, 6, 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1],
    ];
    for (const deltaX of swipes.flat()) {
      const init = { deltaX, bubbles: true, cancelable: true };
      el.dispatchEvent(new WheelEvent("wheel", init));
      await new Promise((resolve) => setTimeout(resolve, 16));
    }
    return count;
  });
  assert.equal(moves, 3);
  await done();
});

test("site: every page is ready for search engines", async () => {
  const pages = readdirSync(SITE, { recursive: true }).filter(
    (file) => file.endsWith(".html") && !/^(docs\/files|pagefind)\//.test(file),
  );
  assert.ok(pages.length > 40);
  const seen = new Map();
  const problems = [];
  const sitemap = readFileSync(join(SITE, "sitemap-0.xml"), "utf8");
  for (const file of pages) {
    const html = readFileSync(join(SITE, file), "utf8");
    // Google reads the first 2 MB of a page.
    if (html.length > 1.9 * 1024 * 1024) problems.push(`${file}: too big`);
    const url = `${SITE_URL}/${file.replace(/index\.html$/, "")}`;
    // The 404, and what comes soon.
    if (html.includes('<meta name="robots" content="noindex">')) {
      if (sitemap.includes(`<loc>${url}</loc>`))
        problems.push(`${file}: in the sitemap, but not for search engines`);
      continue;
    }
    if (!html.includes(`<link rel="canonical" href="${url}">`))
      problems.push(`${file}: wrong canonical`);
    const title = html.match(/<title>([^<]+)/)?.[1];
    const about = html.match(/<meta name="description" content="([^"]+)/)?.[1];
    if (!(about?.length >= 70 && about.length <= 160))
      problems.push(`${file}: a description of ${about?.length} characters`);
    // Every page under a section says where it sits.
    if (
      /^docs\/(components\/)?[^/]+\/index\.html$/.test(file) &&
      file !== "docs/components/index.html"
    ) {
      const schema = html.match(
        /<script type="application\/ld\+json">(.*?)<\/script>/,
      );
      if (JSON.parse(schema?.[1] ?? "{}").itemListElement?.at(-1).item !== url)
        problems.push(`${file}: wrong breadcrumb data`);
    }
    if (!sitemap.includes(`<loc>${url}</loc>`))
      problems.push(`${file}: not in the sitemap`);
    // Each page has a picture of its own.
    const picture = html.match(/"og:image" content="[^"]*(\/og\/[^"]+)/)?.[1];
    if (!picture || !existsSync(join(SITE, picture)))
      problems.push(`${file}: no link preview picture`);
    for (const text of [title, about, picture]) {
      if (!text || seen.has(text))
        problems.push(
          `${file}: "${text}" is missing or also on ${seen.get(text)}`,
        );
      seen.set(text, file);
    }
  }
  assert.deepEqual(problems, []);
  assert.ok(!sitemap.includes("/docs/files/"));
});

test("site: the footer is at the bottom of a short page", async () => {
  const { page, done } = await openPage("/404.html");
  for (const viewport of [
    { width: 1280, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    const footer = await page.locator("body footer").boundingBox();
    assert.ok(
      Math.abs(footer.y + footer.height - viewport.height) <= 1,
      `it ends at ${footer.y + footer.height} of ${viewport.height}`,
    );
  }
  await done();
});

test("site: the header is clear until something scrolls under it", async () => {
  const { page, done } = await openPage("/");
  const opacity = () =>
    page
      .locator("body header")
      .first()
      .evaluate((el) => Number(getComputedStyle(el, "::before").opacity));
  assert.equal(await opacity(), 0);
  await page.evaluate(() => scrollTo(0, 400));
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector("body header"), "::before")
        .opacity === "1",
  );
  await done();
});

test("site: the examples on the home page work", async () => {
  const { page, done } = await openPage("/");
  const example = (name) => page.locator(`[data-example="${name}"]`);

  await example("boarding-pass")
    .getByRole("button", { name: "Check in" })
    .click();
  await page.getByText("You are checked in").first().waitFor();

  await page.getByRole("button", { name: "Show °F" }).click();
  await example("weather").getByText("25°").first().waitFor();

  await example("tea-house")
    .getByRole("button", { name: "One more Dal bhat" })
    .click();
  await example("tea-house").getByText("Rs 2,500").waitFor();

  await example("chat").getByRole("textbox").fill("Coffee first");
  await example("chat").getByRole("textbox").press("Enter");
  await example("chat").getByRole("log").getByText("Coffee first").waitFor();

  await example("postcard").getByRole("button", { name: "Post it" }).click();
  await page.getByText("Postcard sent").first().waitFor();
  await done();
});

test("codes: drawn again for a new value, and blank for one they cannot hold", async () => {
  for (const [name, good, bad] of [
    ["qr-code", "Zażółć", "x".repeat(3000)],
    ["barcode", "Room 7", "é"],
  ]) {
    const { page, done } = await openPage(`/docs/components/${name}/`);
    const demo = page.locator(`[data-demo="${name}-live"]`);
    const code = demo.locator(`yp-${name}`);
    const drawing = () => code.locator("path").getAttribute("d");
    const before = await drawing();
    // Set on the element: the field of the barcode example stops at 16 characters.
    const set = (value) =>
      code.evaluate((el, next) => el.setAttribute("value", next), value);
    await set(bad);
    await demo.locator("[data-invalid]").waitFor();
    assert.equal(await drawing(), "");
    await set(good);
    await demo.locator(`yp-${name}:not([data-invalid])`).waitFor();
    assert.ok(await drawing());
    assert.notEqual(await drawing(), before);
    await done();
  }
});

test("barcode: the thinnest bar keeps the width a scanner needs", async () => {
  const { page, done } = await openPage("/docs/components/barcode/");
  const widths = await page
    .locator("main yp-barcode svg")
    .evaluateAll((all) =>
      all.map(
        (svg) => svg.getBoundingClientRect().width / svg.viewBox.baseVal.width,
      ),
    );
  assert.ok(widths.length >= 5);
  for (const width of widths) assert.ok(width >= 1.99, `${width}px`);
  await done();
});

test("input: the button of a file input sits in the middle", async () => {
  const { demos, done } = await open("input");
  const { field, content } = await demos
    .locator('input[type="file"]')
    .evaluate((el) => {
      const { lineHeight, paddingTop, height } = getComputedStyle(el);
      return {
        field: Number.parseFloat(height),
        content:
          Number.parseFloat(lineHeight) + 2 * Number.parseFloat(paddingTop) + 2,
      };
    });
  assert.ok(Math.abs(field - content) <= 1, `${content} in ${field}`);
  await done();
});

test("site: a link in On this page glides to its section", async () => {
  const { page, done } = await openPage("/docs/components/dialog/");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  const top = () => page.evaluate(() => scrollY);
  await page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Events" })
    .click();
  const passed = new Set();
  for (let i = 0; i < 100 && passed.size < 4; i++) {
    passed.add(await top());
    await page.waitForTimeout(16);
  }
  assert.ok(passed.size >= 4, "it jumped");
  await page.waitForFunction(() => {
    const { top } = document.getElementById("events").getBoundingClientRect();
    return top >= 60 && top < innerHeight;
  });
  await done();
});

test("input: only our own clear button shows", async () => {
  const { page, demos, done } = await open("input");
  const group = demos.locator("ui-input-group:has(ui-input-clear)");
  const input = group.locator('input[type="search"]');
  await input.fill("Hollis");
  // The browser's button would be at the end of the input. Its style cannot be read, so press there.
  const { x, y, width, height } = await input.boundingBox();
  await page.mouse.click(x + width - 8, y + height / 2);
  assert.equal(await input.inputValue(), "Hollis");
  await group.getByRole("button", { name: "Clear search" }).click();
  assert.equal(await input.inputValue(), "");
  await done();
});

test("examples: a sent message joins the chat", async () => {
  const { page, done } = await openPage("/docs/components/message/");
  const demo = page.locator('[data-demo="message-send"]');
  await demo.getByRole("textbox").fill("Dal bhat");
  await demo.getByRole("button", { name: "Send" }).click();
  await demo.getByRole("log").getByText("Dal bhat").waitFor();
  await done();
});

test("examples: a dialog's form checks itself, then closes the dialog", async () => {
  const { page, done } = await openPage("/docs/components/dialog/");
  const demo = page.locator('[data-demo="dialog-form"]');
  await demo.getByRole("button", { name: "New project" }).click();
  await page.getByRole("button", { name: "Create" }).click();
  await page
    .getByRole("dialog")
    .getByText("Give the project a name.")
    .waitFor();
  await page.getByRole("dialog").getByRole("textbox").fill("Atlas");
  await page.getByRole("button", { name: "Create" }).click();
  await demo.getByText("Created Atlas.").waitFor();
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await done();
});

test("drawer: moves between snap points, steps back for another, and swipes away", async () => {
  const { page, demos, done } = await open("drawer");
  const drawer = page.getByRole("dialog");
  await demos.getByRole("button", { name: "Browse trails" }).click();
  await checkPattern(drawer, "dialog");
  const at = (point) =>
    page.locator(`ui-drawer-content[data-snap-point="${point}"]`).waitFor();
  await at("0.6");
  const handle = drawer.getByRole("button", { name: "Resize" });
  await handle.press("ArrowUp");
  await at("1");
  await handle.press("Home");
  await at("0.3");
  // Dragged down past its smallest snap point, it closes.
  await page.waitForTimeout(400);
  const { x, y, width, height } = await handle.boundingBox();
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + width / 2, y + 400, { steps: 8 });
  await page.mouse.up();
  await drawer.waitFor({ state: "hidden" });

  await demos.getByRole("button", { name: "Settings" }).click();
  await drawer.getByRole("button", { name: "Quiet hours" }).click();
  const beneath = page.locator("ui-drawer-content[data-nested-open]");
  await beneath.waitFor();
  await page.waitForFunction(
    (el) => getComputedStyle(el).scale === "0.96",
    await beneath.elementHandle(),
  );
  await page.keyboard.press("Escape");
  await beneath.waitFor({ state: "detached" });
  await page
    .getByRole("dialog", { name: "Quiet hours" })
    .waitFor({ state: "hidden" });
  assert.equal(await drawer.count(), 1);
  await page.keyboard.press("Escape");
  await drawer.waitFor({ state: "hidden" });
  await done();
});

test("examples: a drawer stays open until its action is done", async () => {
  const { page, demos, done } = await open("drawer");
  await demos.getByRole("button", { name: "Add a note" }).click();
  const drawer = page.getByRole("dialog");
  await drawer.getByRole("button", { name: "Save" }).click();
  await drawer.getByRole("button", { name: "Saving" }).waitFor();
  await page.keyboard.press("Escape");
  assert.equal(await drawer.count(), 1);
  await drawer.waitFor({ state: "hidden" });
  await done();
});

test("site: the components are one list, from A to Z", async () => {
  const { page, done } = await openPage("/docs/components/");
  const names = await page.locator("article a p:first-child").allTextContents();
  assert.ok(names.includes("Drawer"));
  assert.deepEqual(
    names,
    names.toSorted((a, b) => a.localeCompare(b)),
  );
  const sidebar = page.locator("aside nav[aria-label=Documentation]").first();
  assert.deepEqual(
    (await sidebar.locator("p").allTextContents()).map((name) => name.trim()),
    ["Getting started", "Frameworks", "Components"],
  );
  await done();
});

test("examples: a select in a form, with options from a server", async () => {
  const { page, done } = await openPage("/docs/components/select/");
  const form = page.locator('[data-demo="select-form"]');
  await form.getByRole("button", { name: "Save" }).click();
  await form.getByText("Choose a region.").waitFor();
  await form.getByRole("combobox", { name: "Region" }).click();
  await page.getByRole("option", { name: "Europe" }).click();
  await form.getByRole("button", { name: "Save" }).click();
  await form.getByText("Sent: plan=pro&region=eu").waitFor();

  const loading = page.locator('[data-demo="select-async"]');
  await loading.getByRole("combobox").click();
  await page.locator("ui-select-status", { hasText: "Loading" }).waitFor();
  await page.getByRole("option", { name: "Grace Hopper" }).click();
  await loading.getByRole("combobox").getByText("Grace Hopper").waitFor();
  await done();
});

test("examples: a command menu searches a server", async () => {
  const { page, done } = await openPage("/docs/components/command/");
  const demo = page.locator('[data-demo="command-async"]');
  await demo.getByRole("combobox").fill("slow");
  await demo.getByText("1 issue", { exact: true }).waitFor();
  assert.deepEqual(await demo.getByRole("option").allTextContents(), [
    "Slow search",
  ]);
  await done();
});

test("site: the last section of the home page works", async () => {
  const { page, done } = await openPage("/");
  const section = page.getByRole("region", { name: "Now plan your own" });
  const corner = () =>
    section
      .getByRole("link", { name: "Book it" })
      .evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
  const round = await corner();
  await section.getByRole("tab", { name: "Sharper" }).click();
  assert.notEqual(round, "0px");
  assert.equal(await corner(), "0px");

  await section.getByRole("tab", { name: "Vue" }).click();
  await section.getByText("component to this Vue project").waitFor();
  await section.getByRole("button", { name: "Copy prompt" }).waitFor();
  // On a phone the long links in it wrap too.
  await page.setViewportSize({ width: 390, height: 800 });
  const hidden = await section
    .locator("[data-slot=code-block-content]:visible")
    .evaluateAll((all) => all.map((el) => el.scrollWidth - el.clientWidth));
  assert.deepEqual(hidden, [0, 0]);

  const lit = section.locator("[data-slot=kbd][data-pressed]");
  await page.keyboard.down("Escape");
  assert.deepEqual(await lit.allTextContents(), ["Esc"]);
  await page.keyboard.up("Escape");
  assert.equal(await lit.count(), 0);
  await done();
});

test("examples: a kbd that listens lights up while its key is held", async () => {
  const { page, done } = await openPage("/docs/components/kbd");
  const demo = page
    .locator('[data-slot="kbd-group"]')
    .filter({ hasText: "Shift" })
    .filter({ hasText: "A" })
    .last();
  const lit = demo.locator("[data-pressed]");
  await page.locator("yp-kbd:defined").first().waitFor({ state: "attached" });
  await page.keyboard.down("Shift");
  await page.keyboard.down("A");
  assert.deepEqual(await lit.allTextContents(), ["Shift", "A"]);
  await page.keyboard.up("A");
  assert.deepEqual(await lit.allTextContents(), ["Shift"]);
  await page.keyboard.up("Shift");
  assert.equal(await lit.count(), 0);

  // A Mac says nothing when a key held with Command is let go.
  const all = page.locator('[data-slot="kbd"][data-pressed]');
  await page.evaluate(() => {
    const send = (type, key) =>
      window.dispatchEvent(new KeyboardEvent(type, { key }));
    send("keydown", "Meta");
    send("keydown", "a");
  });
  assert.ok((await all.count()) > 1);
  await page.evaluate(() =>
    window.dispatchEvent(new KeyboardEvent("keyup", { key: "Meta" })),
  );
  assert.equal(await all.count(), 0);
  await done();
});

test("site: the 404 lights up under the pointer, then cools down", async () => {
  const { page, done } = await openPage("/404.html");
  await page.getByRole("img", { name: "404" }).hover();
  const lit = page.locator("[data-trail] [data-lit]");
  await lit.first().waitFor();
  await page.mouse.move(0, 0);
  await lit.first().waitFor({ state: "detached" });
  await done();
});

test("site: what comes soon has a page, and a link that says where you are", async () => {
  for (const name of ["Blocks", "Templates"]) {
    const { page, done } = await openPage("/");
    const link = page
      .getByRole("banner")
      .getByRole("link", { name, exact: true });
    await link.click();
    await page
      .getByRole("heading", { name: `${name} are coming soon` })
      .waitFor();
    assert.equal(await link.getAttribute("aria-current"), "page");
    await done();
  }
});

test("site: the 404 search opens the component you pick", async () => {
  const { page, done } = await openPage("/404.html");
  const input = page.getByRole("combobox", { name: "Search components" });
  await input.click();
  await input.pressSequentially("date");
  await assertBold(
    page.getByRole("option", { name: "Date picker" }).locator("mark"),
  );
  await page.keyboard.press("Enter");
  await page.waitForURL(/\/docs\/components\/date-picker$/);
  await done();
});

test("command: what matched is bold, in the demos and the site search", async () => {
  const { page, done } = await open("command");
  await page
    .getByRole("combobox", { name: "Search commands" })
    .first()
    .pressSequentially("cal");
  await assertBold(
    page.getByRole("option", { name: "Calendar" }).first().locator("mark"),
  );
  await page.keyboard.press("ControlOrMeta+k");
  const search = page.getByRole("dialog", { name: "Search the docs" });
  await search.getByRole("combobox").pressSequentially("date");
  await assertBold(
    search.getByRole("option", { name: "Date picker" }).first().locator("mark"),
  );
  await assertBold(search.locator("[data-excerpt] mark"));
  await done();
});

test("docs: the Manual tab loads the files when it is opened", async () => {
  const { page, done } = await open("button");
  const install = page.locator("[data-install]");
  const files = install.locator("[data-files]");
  assert.equal(await files.locator("yp-code-block").count(), 0);
  await install.getByRole("tab", { name: "Manual" }).click();
  await install.getByText("npx astro add tailwind").waitFor();
  await files.getByText("src/components/ui/button/Button.astro").waitFor();
  await files.getByRole("button", { name: "Show more" }).first().click();
  await done();
});

test("docs: the chosen framework is shown and remembered", async () => {
  const { page, done } = await open("button");
  const install = page.locator("[data-install]");
  const shown = install.locator("[data-for]:not([hidden])");
  assert.equal(await shown.getAttribute("data-for"), "astro");
  // The select sits beside the tabs, or above them on a phone: never on top.
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    const list = await install.getByRole("tablist").first().boundingBox();
    const select = await install.getByRole("combobox").boundingBox();
    assert.ok(
      select.x >= list.x + list.width || select.y + select.height <= list.y,
      `the framework select covers the tabs at ${width}px`,
    );
    const block = await install.boundingBox();
    assert.ok(
      select.x + select.width <= block.x + block.width + 1,
      `the framework select sticks out at ${width}px`,
    );
  }
  await install.getByRole("combobox", { name: "Framework" }).click();
  await page.getByRole("option", { name: "Vue" }).click();
  assert.equal(await shown.getAttribute("data-for"), "vue");
  const text = await shown.textContent();
  assert.match(text, /@ui-sdk\/vue/);
  // The docs it links to are pages this build has.
  const links = text.match(new RegExp(`${SITE_URL}[^\\s)]+`, "g"));
  assert.equal(links.length, 2);
  for (const link of links)
    assert.ok(existsSync(join(SITE, new URL(link).pathname)), link);
  // Its panel was hidden when the page loaded: Show more must still find what is cut off.
  const box = shown.locator("yp-code-block-content");
  const cut = await box.evaluate((el) => el.clientHeight);
  await shown.getByRole("button", { name: "Show more" }).click();
  await page.waitForFunction(
    ([el, was]) => el.clientHeight > was,
    [await box.elementHandle(), cut],
  );
  await page.goto(`${ORIGIN}/docs/components/lightbox`);
  assert.equal(await shown.getAttribute("data-for"), "vue");
  await install.getByText("Vue", { exact: true }).first().waitFor();
  await done();
});

test("lightbox: a dialog that moves through its items", async () => {
  const { page, demos, done } = await open("lightbox");
  const group = lightboxGroup(page, demos)
    .filter({ has: page.locator("yp-lightbox-sidebar") })
    .first();
  const trigger = group.locator("yp-lightbox-trigger button").first();
  const content = group.locator('[data-part="content"]');
  await trigger.click();
  await checkPattern(group.locator('[data-part="dialog"]'), "dialog");

  await trigger.click();
  await content.and(page.locator("[data-open]")).waitFor();
  const thumbs = group.locator('[data-part="item-trigger"]:not(template *)');
  const inert = page.locator("[inert] *");
  // The sidebar starts open in this example. Its button closes it and opens it again.
  await group.locator('[data-part="sidebar-trigger"]').click();
  await thumbs.nth(2).and(inert).waitFor({ state: "attached" });
  await group.locator('[data-part="sidebar-trigger"]').click();
  await thumbs.nth(2).click();
  assert.equal(await thumbs.nth(2).getAttribute("aria-current"), "true");
  await page.keyboard.press("ArrowRight");
  assert.equal(await thumbs.nth(2).getAttribute("aria-current"), null);
  await page.keyboard.press("Escape");
  await content.and(page.locator("[data-open]")).waitFor({ state: "detached" });
  assert.equal(
    await trigger.evaluate((el) => el === document.activeElement),
    true,
  );
  await done();
});

test("lightbox: the api waits for it to open, and a cancelled move stays put", async () => {
  const { page, demos, done } = await open("lightbox");
  const group = lightboxGroup(page, demos).first();
  const result = await group.evaluate(async (el) => {
    const wait = () => new Promise((resolve) => setTimeout(resolve, 600));
    const open = () => el.querySelector('[data-part="content"][data-open]');
    const current = () =>
      el.querySelectorAll("yp-lightbox-trigger > [data-active]").length;
    const trigger = el.querySelector("yp-lightbox-trigger button");
    trigger.click();
    await wait();
    el.api.close();
    await wait();
    el.api.next();
    const whileClosed = current();

    const events = [];
    for (const type of ["openchange", "indexchange"])
      el.addEventListener(type, (event) => {
        if (event.target !== el) return;
        events.push(`${type} ${event.detail.value}`);
        if (type === "indexchange") event.preventDefault();
      });
    trigger.click();
    await wait();
    el.api.next();
    await wait();
    const stayed = el.querySelector("yp-lightbox-count")?.textContent;
    el.api.close();
    await wait();
    // Opening another item is refused before anything says the lightbox opened.
    el.querySelectorAll("yp-lightbox-trigger button")[1].click();
    await wait();
    return { whileClosed, stayed, events, open: !!open() };
  });
  assert.equal(result.whileClosed, 0);
  if (result.stayed) assert.match(result.stayed, /^1 \//);
  assert.deepEqual(result.events, [
    "openchange true",
    "indexchange 1",
    "openchange false",
    "indexchange 1",
  ]);
  assert.equal(result.open, false);
  await done();
});

test("combobox: the trigger follows the value, also after a move", async () => {
  const { page, demos, done } = await open("combobox");
  const box = demos
    .locator("ui-combobox")
    .filter({ has: page.locator("[data-combobox-label]") })
    .first();
  const label = box.locator("[data-combobox-label]").first();
  const placeholder = await label.textContent();
  const value = await box
    .locator("ui-combobox-item")
    .first()
    .getAttribute("value");
  await box.evaluate((el, next) => el.setAttribute("value", next), value);
  await page.waitForFunction(
    ([node, empty]) => node.textContent !== empty,
    [await label.elementHandle(), placeholder],
  );
  // Out of the page and back, then cleared: the first placeholder returns.
  await box.evaluate((el) => {
    const parent = el.parentElement;
    el.remove();
    return new Promise((resolve) =>
      setTimeout(() => resolve(parent.append(el)), 100),
    );
  });
  await page.waitForTimeout(200);
  await box.evaluate((el) => {
    el.value = null;
  });
  await page.waitForTimeout(100);
  assert.equal((await label.textContent()).trim(), placeholder.trim());
  await done();
});

test("switch: focus shows", async () => {
  const { page, demos, done } = await open("switch");
  const toggle = demos
    .locator("ui-switch[data-checked]:not([data-disabled])")
    .first();
  await toggle.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  assert.equal(
    await toggle.evaluate((el) => getComputedStyle(el).outlineStyle),
    "solid",
  );
  await done();
});

test("switch: a click leaves no focus border", async () => {
  const { page, demos, done } = await open("switch");
  // Held as an element: the selector would move on once the click checks it.
  const toggle = await demos
    .locator("ui-switch:not([data-checked]):not([data-disabled])")
    .first()
    .elementHandle();
  const border = () =>
    toggle.evaluate((el) => getComputedStyle(el).borderTopColor);
  await toggle.scrollIntoViewIfNeeded();
  const rest = await border();
  // On, then off again.
  await toggle.click();
  await toggle.click();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(500);
  assert.equal(await border(), rest);
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await page.waitForTimeout(500);
  assert.notEqual(await border(), rest);
  await done();
});

test("label: a click focuses its control without a ring", async () => {
  for (const [name, tag] of [
    ["checkbox", "ui-checkbox"],
    ["switch", "ui-switch"],
    ["radio-group", "ui-radio"],
  ]) {
    const { page, demos, done } = await open(name);
    const control = demos
      .locator(`ui-label ${tag}:not([data-disabled])`)
      .first();
    await control.scrollIntoViewIfNeeded();
    const box = await control.boundingBox();
    await page.mouse.click(box.x + box.width + 30, box.y + box.height / 2);
    assert.deepEqual(
      await control.evaluate((el) => [
        el.matches(":focus"),
        el.matches(":focus-visible"),
      ]),
      [true, false],
      name,
    );
    await done();
  }
});

test("docs: the sidebar stays where it was across pages", async () => {
  const { page, done } = await open("switch");
  await page.setViewportSize({ width: 1280, height: 500 });
  const list = page.locator("aside[aria-label=Sidebar]");
  await list.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  const before = await list.evaluate((el) => el.scrollTop);
  assert.ok(before > 0);
  await list.getByRole("link", { name: "Toast" }).click();
  await page.waitForURL(/\/toast$/);
  assert.equal(await list.evaluate((el) => el.scrollTop), before);
  await done();
});

test("table: only an overflowing one takes focus", async () => {
  const { demos, done } = await open("table");
  const scroller = demos.locator("yp-table-scroller").first();
  assert.equal(await scroller.getAttribute("tabindex"), null);
  await scroller.evaluate((el) => {
    el.style.width = "80px";
  });
  await demos.locator("yp-table-scroller[tabindex='0']").first().waitFor();
  await done();
});

/** Demos that show what happens when a file is not there. */
const MISSING = /missing-(avatar|image)/;

test("every component page: no errors, no sideways scroll on a phone", async () => {
  const names = readdirSync(join(ROOT, "apps/www/src/content/docs/components"))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(".mdx", ""));
  const problems = [];
  for (const name of names) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    page.on("pageerror", (error) => problems.push(`${name}: ${error.message}`));
    page.on("response", (response) => {
      if (response.status() >= 400 && !MISSING.test(response.url()))
        problems.push(`${name}: ${response.status()} ${response.url()}`);
    });
    await page.route(`${ORIGIN}/**`, serve);
    await page.route(`${ORIGIN}/__sdk/**`, serveSdk);
    await page.goto(`${ORIGIN}/docs/components/${name}`, {
      waitUntil: "load",
    });
    const over = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    if (over > 0) problems.push(`${name}: scrolls sideways by ${over}px`);
    await page.close();
  }
  assert.deepEqual(problems, []);
});
