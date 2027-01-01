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

/** Waits until an element has faded in or out. */
async function waitForOpacity(locator, value) {
  const el = await locator.elementHandle();
  await locator
    .page()
    .waitForFunction(
      ([el, v]) => getComputedStyle(el).opacity === v,
      [el, value],
    );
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
  await demos
    .locator('img[data-slot="image"][data-loading-status="loaded"]')
    .first()
    .waitFor();
  await done();
});

test("image: a placeholder until it has loaded, and a fallback for a broken one", async () => {
  const { page, demos, done } = await open("image");
  const visible = (frame, selector) =>
    frame
      .locator(selector)
      .evaluate((el) => el.checkVisibility({ visibilityProperty: true }));
  const broken = demos.locator("yp-image:has([data-slot=image-fallback])");
  await broken.locator('[data-loading-status="error"]').waitFor();
  assert.equal(await visible(broken, "[data-slot=image-fallback]"), true);

  // The next pictures wait until they are let go.
  let go;
  const gate = new Promise((resolve) => {
    go = resolve;
  });
  await page.route(/\.avif\?\d/, async (route) => {
    await gate;
    await serve(route);
  });
  await demos.locator('[data-demo="load-again"]').click();
  const frame = demos.locator("yp-image:has(.animate-pulse)");
  await frame.locator('[data-loading-status="loading"]').waitFor();
  assert.equal(await visible(frame, ".animate-pulse"), true);
  go();
  await frame.locator('[data-loading-status="loaded"]').waitFor();
  await page.waitForFunction(
    () =>
      !document
        .querySelector("yp-image .animate-pulse")
        .checkVisibility({ visibilityProperty: true }),
  );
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

test("code block: Expand is a disclosure", async () => {
  const { page, demos, done } = await open("code-block");
  const block = demos
    .locator("yp-code-block:visible")
    .filter({ has: page.locator("yp-code-block-expand") })
    .first();
  await block.scrollIntoViewIfNeeded();
  await checkPattern(block.locator("yp-code-block-expand"), "disclosure");
  await done();
});

test("code block: a button in the header wraps the lines", async () => {
  const { demos, done } = await open("code-block");
  const content = demos.locator("yp-code-block-content").first();
  const hidden = () =>
    content.evaluate((el) => el.scrollWidth - el.clientWidth);
  const wrap = demos.getByRole("button", { name: "Wrap lines" });
  assert.ok((await hidden()) > 0);
  await wrap.click();
  assert.equal(await wrap.getAttribute("aria-pressed"), "true");
  assert.equal(await hidden(), 0);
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
  await demos
    .locator('img.rounded-md[data-loading-status="loaded"]')
    .first()
    .waitFor();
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
      /^docs\/((components|hooks)\/)?[^/]+\/index\.html$/.test(file) &&
      !["docs/components/index.html", "docs/hooks/index.html"].includes(file)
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

test("site: shadcn's command can add every component, and what one needs stays in a folder of ours", () => {
  const folder = join(SITE, "r");
  const read = (name) =>
    JSON.parse(readFileSync(join(folder, `${name}.json`), "utf8"));
  const names = readdirSync(join(SITE, "../../../registry/react"))
    .map((file) => file.slice(0, -5))
    .filter((name) => !["index", "theme", "utils"].includes(name));
  assert.ok(names.includes("select") && names.includes("use-in-view"));
  for (const name of names)
    for (const [id, target] of [
      [name, /^@(ui|hooks)\/[\w-]+\.tsx?$/],
      [`yaypril/${name}`, /^@(components|hooks)\/yaypril\/[\w-]+\.tsx?$/],
    ]) {
      const { files, registryDependencies } = read(id);
      for (const url of registryDependencies) {
        const other = url.replace(`${SITE_URL}/r/`, "").replace(".json", "");
        assert.match(other, /^(theme$|yaypril\/)/);
        read(other);
      }
      for (const file of files) {
        assert.match(file.target, target);
        assert.doesNotMatch(file.content, /\bdata-(open|selected|disabled):/);
        assert.doesNotMatch(
          file.content,
          /"@\/components\/ui\/|"@\/hooks\/use-/,
        );
      }
    }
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
    .getByRole("link", { name: "Styling" })
    .click();
  const passed = new Set();
  for (let i = 0; i < 100 && passed.size < 4; i++) {
    passed.add(await top());
    await page.waitForTimeout(16);
  }
  assert.ok(passed.size >= 4, "it jumped");
  await page.waitForFunction(() => {
    const { top } = document.getElementById("styling").getBoundingClientRect();
    return top >= 60 && top < innerHeight;
  });
  await done();
});

test("field: a card picks its control wherever it is pressed", async () => {
  const { page, done } = await openPage("/docs/components/field/");
  const plans = page.getByRole("radiogroup", { name: "Plan" });
  await plans.getByText("More room for a growing team.").click();
  const pro = plans.getByRole("radio", { name: /^Pro/ });
  assert.equal(await pro.getAttribute("aria-checked"), "true");
  await done();
});

test("checkbox: a press just beside it counts", async () => {
  const { page, demos, done } = await open("checkbox");
  const box = demos.getByRole("checkbox").first();
  const before = await box.getAttribute("aria-checked");
  const { x, y } = await box.boundingBox();
  await page.mouse.click(x - 5, y + 8);
  assert.notEqual(await box.getAttribute("aria-checked"), before);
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
  await handle.click({ trial: true });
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
  // A spinner takes the place of the text.
  await drawer.locator("button[data-pending] svg.animate-spin").waitFor();
  await page.keyboard.press("Escape");
  assert.equal(await drawer.count(), 1);
  await drawer.waitFor({ state: "hidden" });
  await done();
});

test("site: on a small screen the menu is a drawer", async () => {
  const { page, done } = await openPage("/docs/components/switch/");
  await page.setViewportSize({ width: 390, height: 780 });
  const trigger = page.getByRole("button", { name: "Open menu" });
  const menu = page.getByRole("dialog", { name: "Menu" });
  const list = menu.locator("div:has(> nav)");
  await trigger.click();
  // The first time it opens at the page being shown.
  await list.waitFor();
  assert.ok(
    await list.evaluate((el) => {
      const at = el
        .querySelector('nav[aria-label="Components"] [aria-current]')
        .getBoundingClientRect();
      const view = el.getBoundingClientRect();
      return at.top >= view.top && at.bottom <= view.bottom;
    }),
  );
  const bottom = await list.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
    return el.scrollTop;
  });
  assert.ok(bottom > 0);
  await menu.getByRole("link", { name: "Toast" }).click();
  await page.waitForURL("**/docs/components/toast");
  // Then it stays where the reader left it: on the next page, opened again, and on one whose link is far away.
  for (const next of ["", "", "/docs/components/accordion/"]) {
    if (next) await page.goto(ORIGIN + next);
    await trigger.click();
    await page.locator('[role="dialog"]:focus').waitFor();
    assert.equal(await list.evaluate((el) => el.scrollTop), bottom);
    await page.keyboard.press("Escape");
    await menu.waitFor({ state: "hidden" });
  }
  await done();
});

test("sidebar: collapses from its button, its edge and the keyboard, and remembers it", async () => {
  const { page, demos, done } = await open("sidebar");
  const layouts = demos.locator("yp-sidebar");
  const widthOf = async (root) =>
    (await root.locator("yp-sidebar-inset").boundingBox()).width;
  const isClosed = (root) =>
    root
      .locator('yp-sidebar-panel[data-state="collapsed"]')
      .waitFor({ state: "attached" });
  const isOpen = (root) =>
    root.locator('yp-sidebar-panel[data-state="expanded"]').waitFor();

  // It does not take the focus from the page when it loads.
  assert.ok(
    await page.evaluate(() => document.activeElement === document.body),
  );

  // The first layout answers the keyboard, and shrinks to its icons.
  const icons = layouts.first();
  const trigger = icons.locator("yp-sidebar-trigger button");
  const inbox = icons.getByRole("button", { name: "Inbox" });
  const before = await widthOf(icons);
  await inbox.hover();
  await page.waitForTimeout(300);
  assert.equal(await page.getByRole("tooltip").count(), 0);
  await page.keyboard.press("ControlOrMeta+b");
  await isClosed(icons);
  assert.equal(await trigger.getAttribute("aria-expanded"), "false");
  assert.ok((await widthOf(icons)) > before + 100);
  await trigger.hover();
  await inbox.hover();
  await page.getByRole("tooltip", { name: "Inbox" }).waitFor();
  await icons.locator("yp-sidebar-rail button").click();
  await isOpen(icons);
  // The tests ask for reduced motion.
  assert.equal(
    await icons
      .locator("yp-sidebar-container")
      .evaluate((el) => getComputedStyle(el).transitionDuration),
    "0s",
  );

  // The second one leaves altogether, and only it does.
  const offcanvas = layouts.nth(1);
  await offcanvas.locator("yp-sidebar-trigger button").click();
  await isClosed(offcanvas);
  await isOpen(icons);
  assert.equal(
    await offcanvas.getByRole("button", { name: "Inbox" }).isVisible(),
    false,
  );

  // The button of a row goes with a press outside.
  const dots = demos.getByRole("button", { name: "More about Tea house" });
  await dots.hover();
  await dots.click();
  await page.mouse.click(5, 5);
  await page.waitForFunction(
    (el) => getComputedStyle(el).opacity === "0",
    await dots.elementHandle(),
  );

  // Its state goes in a cookie when it is given one, and a listener can refuse the change.
  await icons.evaluate((el) => {
    el.setAttribute("cookie", "sidebar_state");
    el.api.setOpen(false);
  });
  assert.match(
    await page.evaluate(() => document.cookie),
    /sidebar_state=false/,
  );
  await icons.evaluate((el) => {
    el.addEventListener("openchange", (event) => event.preventDefault());
    el.api.setOpen(true);
  });
  assert.equal(await icons.evaluate((el) => el.api.isOpen()), false);

  // The row that opens a menu inside it says so itself.
  await offcanvas.evaluate((el) => {
    el.open = true;
    el.open = false;
  });
  await isClosed(offcanvas);
  const routes = icons.locator("ui-collapsible-trigger button");
  assert.equal(await routes.getAttribute("aria-expanded"), "true");

  // One that starts closed is drawn closed before any script file has run.
  await page.route("**/*.js", (route) => route.abort());
  await page.goto(`${ORIGIN}/docs/components/sidebar/`);
  const panel = page
    .locator('yp-sidebar[default-open="false"] yp-sidebar-panel')
    .first();
  assert.equal(await panel.getAttribute("data-collapsible"), "icon");
  assert.ok((await panel.boundingBox()).width < 60);
  // So is one that was left closed, when the page has the cookie.
  const html = readFileSync(
    join(SITE, "docs/components/sidebar/index.html"),
    "utf8",
  );
  await page.route("**/docs/components/sidebar/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: html.replace("<yp-sidebar ", '<yp-sidebar cookie="sidebar_state" '),
    }),
  );
  await page.reload();
  const left = page.locator("yp-sidebar[cookie] yp-sidebar-panel");
  assert.equal(await left.getAttribute("data-state"), "collapsed");
  await done();
});

test("sidebar: on a small screen it comes over the page, or pushes it aside", async () => {
  const { page, done } = await open("sidebar", {
    viewport: { width: 390, height: 780 },
  });
  const trigger = page.locator("yp-sidebar-trigger button");
  const inbox = page.getByRole("button", { name: "Inbox" });
  const inset = page.locator("yp-sidebar-inset");
  const show = (name) =>
    page.goto(`${ORIGIN}/docs/files/frame/sidebar/${name}/`, {
      waitUntil: "networkidle",
    });

  await show("MobileDrawer");
  assert.equal(await inbox.isVisible(), false);
  await trigger.click();
  await page.getByRole("dialog").getByRole("button", { name: "Inbox" }).click();
  assert.equal((await inset.boundingBox()).x, 0);
  await page.keyboard.press("Escape");
  await inbox.waitFor({ state: "hidden" });
  await page.locator("yp-sidebar-trigger button:focus").waitFor();
  // Taken out of the page and put back, it still opens. A refused change leaves it open.
  await page.locator("yp-sidebar").evaluate(async (el) => {
    const home = el.parentElement;
    el.remove();
    await new Promise((done) => setTimeout(done, 100));
    home.prepend(el);
  });
  await trigger.click();
  await inbox.waitFor();
  await page.locator("yp-sidebar").evaluate((el) => {
    el.addEventListener("openmobilechange", (e) => e.preventDefault(), {
      once: true,
    });
  });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  assert.equal(await inbox.isVisible(), true);
  await page.keyboard.press("Escape");
  await inbox.waitFor({ state: "hidden" });
  // With room again the same sidebar is part of the page.
  await page.setViewportSize({ width: 1000, height: 780 });
  await inbox.waitFor();
  assert.equal(await page.getByRole("dialog").count(), 0);
  assert.ok((await inset.boundingBox()).x > 200);

  // One that floats is a card there too.
  await page.setViewportSize({ width: 390, height: 780 });
  await show("MobileFloating");
  await trigger.click();
  await inbox.waitFor();
  assert.equal((await page.locator("yp-sidebar-inner").boundingBox()).x, 8);

  await show("MobilePush");
  assert.equal(await inbox.isVisible(), false);
  assert.ok(
    await page.evaluate(() => document.activeElement === document.body),
  );
  await trigger.click();
  await inbox.waitFor();
  assert.ok((await inset.boundingBox()).x > 200);
  assert.equal(await page.locator("yp-sidebar-inset[inert]").count(), 1);
  await page.locator("yp-sidebar-container:focus").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("yp-sidebar-trigger button:focus").waitFor();
  assert.equal(await trigger.getAttribute("aria-expanded"), "false");
  await trigger.click();
  await page.locator("yp-sidebar-inset[inert]").waitFor();
  // On the strip of the page that is left.
  await page.mouse.click(375, 300);
  await page.locator("yp-sidebar-inset:not([inert])").waitFor();
  await done();
});

test("lists: a row is as tall on a phone as on a computer", async () => {
  const heights = async (name, options) => {
    const { page, demos, done } = await open(name, options);
    const triggers = demos
      .locator('[aria-haspopup], [role="combobox"]')
      .filter({ visible: true });
    const rows = page
      .locator('[role="menuitem"], [role="option"]')
      .filter({ visible: true });
    const all = [];
    // The menu of the page itself, whose rows are links, and the first example.
    for (const trigger of [triggers.first(), triggers.nth(1)]) {
      await trigger.click();
      all.push(await rows.first().evaluate((el) => el.offsetHeight));
      await page.keyboard.press("Escape");
      await rows.first().waitFor({ state: "hidden" });
    }
    await done();
    return all;
  };
  const phone = { hasTouch: true, isMobile: true };
  for (const name of ["menu", "select", "combobox"])
    assert.deepEqual(await heights(name, phone), await heights(name));
});

test("collapsible: opens, closes, and says which", async () => {
  const { demos, done } = await open("collapsible");
  const all = demos.locator("ui-collapsible");
  const trigger = all.first().getByRole("button");
  const tea = all.first().getByText("Tea, and more tea");
  assert.equal(await trigger.getAttribute("aria-expanded"), "true");
  await trigger.press("Enter");
  await tea.waitFor({ state: "hidden" });
  assert.equal(await trigger.getAttribute("aria-expanded"), "false");
  await trigger.click();
  await tea.waitFor();
  // All of its height is in the panel, so nothing is left to jump at the end.
  // Read at once: it is still opening.
  const [whole, ...parts] = await all
    .first()
    .evaluate((el) =>
      [
        el,
        el.querySelector("button"),
        el.querySelector("ui-collapsible-panel"),
      ].map((each) => each.offsetHeight),
    );
  assert.equal(
    whole,
    parts.reduce((sum, height) => sum + height),
  );
  const small = all.nth(1).locator("ui-collapsible-panel");
  assert.equal(await small.getAttribute("hidden"), "until-found");
  await done();
});

test("emoji picker: is searched and picked from, in a skin tone, from this site", async () => {
  const outside = [];
  const { page, demos, done } = await open("emoji-picker");
  page.on("request", (request) => {
    if (!request.url().startsWith(ORIGIN)) outside.push(request.url());
  });
  await page.reload({ waitUntil: "networkidle" });
  const picker = demos.locator("yp-emoji-picker").first();
  const search = picker.getByRole("combobox", { name: "Search" });
  const said = demos.locator("[data-demo=emoji-picker] p");
  await picker.getByRole("menuitem", { name: "grinning face" }).first().click();
  await said.filter({ hasText: "😀" }).waitFor();
  // The same button opens the skin tones and closes them.
  const tones = picker.getByRole("button", { name: /skin tone/ });
  const tone = picker.getByRole("option", { name: "Medium", exact: true });
  // Its list fades like every other one in the kit.
  assert.match(
    await picker
      .locator(".tabpanel")
      .evaluate((el) => getComputedStyle(el).animationName),
    /^scroll-fade-start/,
  );
  await tones.click();
  await tone.waitFor();
  await tones.click();
  await tone.waitFor({ state: "hidden" });
  await tones.click();
  await picker.getByRole("option", { name: "Medium", exact: true }).click();
  await search.fill("waving hand");
  await picker.getByRole("option", { name: "👋🏽" }).waitFor();
  await search.press("ArrowDown");
  await search.press("Enter");
  await said.filter({ hasText: "👋🏽" }).waitFor();
  // The one in the closed popover has loaded nothing.
  assert.equal(await demos.locator("emoji-picker").count(), 1);
  assert.deepEqual(outside, []);
  await done();
});

test("message: a reaction is added, replaced, taken back and refused", async () => {
  const { page, demos, done } = await open("message");
  const demo = demos.filter({ hasText: "Lunch is on me today." });
  const point = (message) =>
    message.locator('[data-slot="message-content"]').hover();
  const pick = async (message, emoji) => {
    await point(message);
    await message.getByRole("button", { name: "Add a reaction" }).click();
    await message
      .getByRole("dialog")
      .getByRole("button", { name: emoji })
      .click();
  };
  const given = (message) =>
    message
      .locator('[data-slot="message-reaction"]:visible')
      .evaluateAll((all) =>
        all.map((el) => [
          el.textContent.replace(/\s+/g, ""),
          el.getAttribute("aria-pressed"),
        ]),
      );
  const lunch = demo.locator("yp-message").first();
  assert.deepEqual(await given(lunch), [
    ["❤️3", "true"],
    ["😂1", "false"],
  ]);
  // One person can give several.
  await pick(lunch, "😮");
  assert.deepEqual(await given(lunch), [
    ["❤️3", "true"],
    ["😂1", "false"],
    ["😮1", "true"],
  ]);
  // The button goes with a press outside, and does not stay for the focus it holds.
  const adder = lunch.locator("yp-message-actions");
  await point(lunch);
  await lunch.getByRole("button", { name: "Add a reaction" }).click();
  await page.mouse.click(5, 5);
  await lunch.getByRole("dialog").waitFor({ state: "hidden" });
  await waitForOpacity(adder, "0");
  const own = lunch.locator('[data-slot="message-reaction"]').last();
  await own.press("Enter");
  assert.equal((await given(lunch)).length, 2);
  await lunch.locator("yp-message-reaction-picker button:focus").waitFor();

  // Any other emoji is behind the last button of the row.
  await point(lunch);
  await lunch.getByRole("button", { name: "Add a reaction" }).click();
  await lunch.getByRole("button", { name: "More emoji" }).click();
  await lunch.locator("yp-emoji-picker input:focus").waitFor();
  await page.keyboard.type("pizza");
  await lunch.getByRole("option", { name: "pizza" }).click();
  await lunch.locator('yp-message-reaction[emoji="🍕"]').waitFor();
  assert.deepEqual((await given(lunch)).at(-1), ["🍕1", "true"]);

  const week = demo.locator("yp-message").nth(1);
  assert.equal(await week.locator("yp-message-reactions").isVisible(), false);
  await pick(week, "👍");
  assert.deepEqual(await given(week), [["👍1", "true"]]);
  await pick(week, "👍");
  assert.equal(await week.locator("yp-message-reactions").isVisible(), false);
  await week.evaluate((el) =>
    el.addEventListener("react", (event) => event.preventDefault()),
  );
  await pick(week, "😂");
  assert.deepEqual(await given(week), []);

  // A message has no buttons of its own.
  const bare = page.locator("yp-message", { hasText: "Tinted" });
  assert.equal(await bare.getByRole("button").count(), 0);
  const plain = demos.locator("yp-message", { hasText: "The yak ate" });
  await pick(plain, "👍");
  await pick(plain, "😂");
  assert.equal((await given(plain)).length, 2);
  // They stay through a move, are copied with it, and follow a script.
  assert.deepEqual(
    await plain.evaluate(async (el) => {
      const settle = () => new Promise((done) => setTimeout(done, 100));
      const counts = (message) =>
        [...message.querySelectorAll("yp-message-reaction")]
          .map((one) => one.textContent.replace(/\s+/g, ""))
          .join(" ");
      const home = el.parentElement;
      const next = el.nextSibling;
      el.remove();
      await settle();
      home.insertBefore(el, next);
      await settle();
      const copy = el.cloneNode(true);
      home.append(copy);
      await settle();
      const moved = [counts(el), counts(copy)];
      copy.remove();
      el.api.react("🎉");
      el.api.react("🚀");
      el.querySelector('[emoji="🎉"]').setAttribute("count", "9");
      await settle();
      return [...moved, counts(el)];
    }),
    ["👍1 😂1", "👍1 😂1", "👍1 😂1 🎉9 🚀1"],
  );
  const chosen = page.locator("yp-message", {
    hasText: "Shall we walk there?",
  });
  assert.equal(await chosen.locator("yp-message-reaction-picker").count(), 1);
  // Someone else's comes from the page, with no event.
  await chosen.evaluate((el) => {
    el.addEventListener("react", () => el.api.setReaction("🥾", 99));
    el.api.setReaction("🥾", 2);
  });
  assert.deepEqual(await given(chosen), [["🥾2", "false"]]);
  await chosen.evaluate((el) => el.api.setReaction("🥾", 0));
  assert.deepEqual(await given(chosen), []);
  assert.equal(await chosen.locator("yp-message-reactions").isVisible(), false);

  // With one each, the new one replaces the last.
  const release = page.locator("yp-message", {
    hasText: "The release is out",
  });
  await pick(release, "🚀");
  await pick(release, "🙏");
  assert.deepEqual(await given(release), [
    ["🎉6", "false"],
    ["🙏3", "true"],
  ]);
  await done();
});

test("message: on a touch screen, holding it opens its menu or the emoji", async () => {
  const { page, demos, done } = await open("message", {
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
  });
  const touch = await page.context().newCDPSession(page);
  const press = async (message, time) => {
    const box = message.locator('[data-slot="message-content"]');
    // In view, and done scrolling.
    await box.tap({ trial: true });
    const { x, y, width, height } = await box.boundingBox();
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: x + width / 2, y: y + height / 2 }],
    });
    await page.waitForTimeout(time);
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  };
  // Only a picker, so it opens the emoji, which stay when the finger leaves.
  const week = page.locator("yp-message", { hasText: "the wrong week" });
  await press(week, 100);
  await page.waitForTimeout(600);
  assert.equal(await week.getByRole("dialog").count(), 0);
  await press(week, 700);
  await week.getByRole("button", { name: "👍" }).tap();
  await week.locator('yp-message-reaction[emoji="👍"]').waitFor();

  // Several buttons are a menu, and an item presses its button.
  const yak = demos.locator("yp-message", { hasText: "The yak ate" });
  const items = yak.getByRole("menuitem");
  await press(yak, 700);
  await items.first().waitFor();
  assert.deepEqual(
    (await items.allTextContents()).map((text) => text.trim()),
    ["Add a reaction", "Reply", "Copy"],
  );
  await items.first().tap();
  await yak.getByRole("button", { name: "❤️" }).tap();
  await yak.locator('yp-message-reaction[emoji="❤️"]').waitFor();
  assert.equal(await yak.locator("ui-menu").count(), 0);
  // A menu of the page's own is opened at once.
  const own = demos.locator("yp-message", { hasText: "Then we follow" });
  await press(own, 700);
  const edit = own.getByRole("menuitem", { name: "Edit" });
  await edit.waitFor();
  // It is at the message, and not at the button it belongs to.
  const under = await own
    .locator('[data-slot="message-content"]')
    .boundingBox();
  const menu = await own.getByRole("menu").boundingBox();
  assert.ok(
    menu.y >= under.y + under.height || menu.y + menu.height <= under.y,
  );
  await edit.tap();

  // A file is a link, and is held like any other.
  const file = page.locator("yp-message", { hasText: "map.svg" });
  await press(file, 700);
  await file.getByRole("button", { name: "👍" }).tap();
  await file.locator('yp-message-reaction[emoji="👍"]').waitFor();

  // A lone button is pressed once the finger is up, when the browser lets it copy.
  const hideOthers = (hidden) =>
    yak.evaluate((el, hidden) => {
      for (const button of el.querySelectorAll("yp-message-actions button"))
        if (button.ariaLabel !== "Reply") button.hidden = hidden;
        else
          button.onclick = () => {
            el.dataset.active = navigator.userActivation.isActive;
          };
    }, hidden);
  await hideOthers(true);
  await press(yak, 700);
  await page.locator('yp-message[data-active="true"]').waitFor();
  await hideOthers(false);

  // A tablet has the width, but nothing to point with.
  await page.setViewportSize({ width: 1024, height: 780 });
  await press(yak, 700);
  await items.first().waitFor();
  const bar = yak.locator("yp-message-actions");
  assert.equal(await bar.evaluate((el) => getComputedStyle(el).opacity), "0");

  // The width of the screen decides, so a mouse holds it too on a small one, and only there.
  const mouse = await open("message");
  const holdWith = async (message) => {
    await message.locator('[data-slot="message-content"]').hover();
    await mouse.page.mouse.down();
    await mouse.page.waitForTimeout(700);
    await mouse.page.mouse.up();
  };
  const wide = mouse.demos.locator("yp-message", {
    hasText: "The yak ate",
  });
  await holdWith(wide);
  await mouse.page.waitForTimeout(200);
  assert.equal(await wide.getByRole("menuitem").count(), 0);
  const frame = mouse.page.frameLocator('iframe[src*="MobileActions"]');
  await mouse.page
    .locator('iframe[src*="MobileActions"]')
    .scrollIntoViewIfNeeded();
  const small = frame.locator("yp-message", { hasText: "for a menu" });
  await small.locator('[style*="--hold-delay"]').waitFor();
  await holdWith(small);
  await small.getByRole("menuitem").nth(2).waitFor();
  await mouse.page.keyboard.press("Escape");
  await small.getByRole("menu").waitFor({ state: "hidden" });
  // Closing what it opened gives the focus back to the button, which only a key then shows.
  const emoji = frame.locator("yp-message", { hasText: "just the emoji" });
  await holdWith(emoji);
  await emoji.getByRole("dialog").waitFor();
  await frame.locator("body").click({ position: { x: 5, y: 5 } });
  await emoji.locator("yp-message-actions button:focus").waitFor();
  await mouse.page.waitForTimeout(400);
  const hidden = emoji.locator("yp-message-actions");
  assert.equal(
    await hidden.evaluate((el) => getComputedStyle(el).opacity),
    "0",
  );
  await mouse.page.keyboard.press("Shift");
  await waitForOpacity(hidden, "1");
  await mouse.done();
  await done();
});

test("password input: shows and hides, and hides again when sent", async () => {
  const { page, demos, done } = await open("password-input");
  const field = demos.locator("ui-password-input").first();
  const input = field.locator("input");
  const toggle = field.getByRole("button", { name: "Show password" });
  assert.equal(await input.getAttribute("type"), "password");
  await input.fill("dal-bhat");
  await toggle.click();
  assert.equal(await input.getAttribute("type"), "text");
  assert.equal(await toggle.getAttribute("aria-pressed"), "true");
  assert.equal(await toggle.locator("svg:visible").count(), 1);
  await toggle.press("Enter");
  assert.equal(await input.getAttribute("type"), "password");
  const rules = page.locator('[data-demo="password-requirements"]');
  await rules.locator("input").pressSequentially("Momo2026");
  assert.equal(await rules.locator("li[data-met]").count(), 3);
  await done();
});

test("number input: steps, stays in its limits and keeps its format", async () => {
  const { demos, done } = await open("number-input");
  const guests = demos.getByRole("textbox", { name: "Guests" });
  await demos.getByRole("button", { name: "Increase" }).first().click();
  assert.equal(await guests.inputValue(), "3");
  await guests.fill("20");
  await guests.press("Enter");
  assert.equal(await guests.inputValue(), "8");
  assert.ok(
    await demos.getByRole("button", { name: "Increase" }).first().isDisabled(),
  );
  const price = demos.getByRole("textbox", { name: "Price" });
  assert.equal(await price.inputValue(), "$19.50");
  await price.press("ArrowUp");
  assert.equal(await price.inputValue(), "$20.00");
  const form = demos.locator('[data-demo="number-form"]');
  await form.getByRole("button", { name: "Continue" }).click();
  await form.getByText("Enter your age.").waitFor();
  await form.getByRole("textbox").fill("30");
  await form.getByRole("button", { name: "Continue" }).click();
  await form.getByText("Sent 30.").waitFor();
  await done();
});

test("otp input: takes a pasted code and says when it is full", async () => {
  const { page, demos, done } = await open("otp-input");
  const code = demos.locator("ui-otp-input").first();
  await code.locator("input").focus();
  await code.locator("input").evaluate((el) => {
    const clipboardData = new DataTransfer();
    clipboardData.setData("text/plain", "123-456");
    el.dispatchEvent(
      new ClipboardEvent("paste", {
        clipboardData,
        bubbles: true,
        cancelable: true,
      }),
    );
  });
  assert.deepEqual(await code.locator("ui-otp-input-slot").allTextContents(), [
    ..."123456",
  ]);
  const check = page.locator('[data-demo="otp-complete"]');
  await check.locator("input").pressSequentially("111111");
  await check.getByText("That code is wrong.").waitFor();
  const colorOf = (locator, name) =>
    locator.evaluate((el, name) => getComputedStyle(el)[name], name);
  assert.equal(
    await colorOf(check.locator("ui-otp-input-slot").first(), "borderTopColor"),
    await colorOf(check.getByText("That code is wrong."), "color"),
  );
  await check.locator("input").fill("123456");
  await check.getByText("You are in.").waitFor();
  await done();
});

test("hooks: the examples do what they say", async () => {
  const { page, done } = await openPage("/docs/hooks/use-breakpoint/");
  const example = (name) =>
    page
      .locator("[data-demo-tabs] [role=tabpanel]")
      .first()
      .filter({
        has: page.locator(`[data-demo="${name}"]`),
      });
  const visit = (name) => page.goto(`${ORIGIN}/docs/hooks/${name}/`);

  const width = example("use-breakpoint");
  await width.getByText("desktop", { exact: true }).waitFor();
  await page.setViewportSize({ width: 800, height: 800 });
  await width.getByText("tablet", { exact: true }).waitFor();
  await page.setViewportSize({ width: 390, height: 800 });
  await width.getByText("phone", { exact: true }).waitFor();
  await page.setViewportSize({ width: 1280, height: 800 });

  await visit("use-media-query");
  const motion = example("use-media-query")
    .getByRole("listitem")
    .filter({ hasText: "less motion" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await motion.getByText("Yes").waitFor();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await motion.getByText("No", { exact: true }).waitFor();

  await visit("use-local-storage");
  const name = page.getByRole("textbox", { name: "Trail name" });
  await name.fill("Slow Yak");
  await page.reload();
  assert.equal(await name.inputValue(), "Slow Yak");
  await page.getByRole("button", { name: "Forget it" }).click();
  assert.equal(await name.inputValue(), "");

  await visit("use-debounced-callback");
  await page
    .getByRole("textbox", { name: "Trip notes" })
    .pressSequentially("socks");
  await page.getByText("Typing…", { exact: true }).waitFor();
  await page.getByText("Saved 5 characters, once.").waitFor();

  await visit("use-in-view");
  const climb = example("use-in-view");
  await climb.getByText("Keep scrolling").waitFor();
  await climb.getByText("Summit").scrollIntoViewIfNeeded();
  await climb.getByText("You are at the top").waitFor();

  await visit("use-click-outside");
  const title = page.getByRole("textbox", { name: "Title" });
  await page.getByRole("button", { name: "Trip to Namche" }).click();
  await title.fill("Trip to Lukla");
  await title.click();
  assert.ok(await title.isVisible());
  await page.getByRole("heading", { level: 1 }).click();
  await page.getByRole("button", { name: "Trip to Lukla" }).waitFor();

  await visit("use-online");
  await page.context().setOffline(true);
  await example("use-online").getByText("Offline").waitFor();
  await page.context().setOffline(false);
  await example("use-online").getByText("Online").waitFor();

  await visit("use-page-visibility");
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { value: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await example("use-page-visibility")
    .getByText("You left this tab 1 times.")
    .waitFor();

  await visit("use-idle");
  await example("use-idle").getByText("Away").waitFor();
  await page.mouse.move(9, 9);
  await example("use-idle").getByText("Here", { exact: true }).waitFor();

  await visit("use-script");
  await page.getByRole("button", { name: "Load a script" }).click();
  await page.getByText("The script is ready.").waitFor();

  await visit("use-element-size");
  await example("use-element-size").getByText("192 × 96").waitFor();

  await visit("use-scroll-position");
  await page.evaluate(() => scrollTo({ top: 120, behavior: "instant" }));
  await example("use-scroll-position")
    .getByText("Scrolled 120 pixels.")
    .waitFor();

  await visit("use-long-press");
  const hold = page.getByRole("button", { name: "Press and hold" });
  await hold.click();
  await example("use-long-press").getByText("Held 0 times.").waitFor();
  await hold.click({ delay: 700 });
  await example("use-long-press").getByText("Held 1 times.").waitFor();

  await visit("use-interval");
  await example("use-interval").getByText("Here for 2 seconds.").waitFor();

  await visit("use-countdown");
  await page.getByRole("button", { name: "Start" }).click();
  await example("use-countdown").getByText("28 seconds left").waitFor();
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("button", { name: "Reset" }).click();
  await example("use-countdown").getByText("30 seconds left").waitFor();

  await visit("use-throttled-callback");
  const area = example("use-throttled-callback").getByText("Move here");
  for (let x = 0; x < 30; x++) await area.hover({ position: { x, y: 2 } });
  await page.waitForTimeout(700);
  const updates = Number((await area.textContent()).match(/\d+/)[0]);
  assert.ok(updates >= 1 && updates < 10, `${updates} updates for 30 moves`);

  await visit("use-session-storage");
  const draft = page.getByRole("textbox", { name: "Draft" });
  await draft.fill("socks");
  await page.reload();
  assert.equal(await draft.inputValue(), "socks");
  await done();
});

test("site: the components are one list, from A to Z", async () => {
  const { page, done } = await openPage("/docs/components/");
  const names = (
    await page.locator(".docs-block > section h3").allTextContents()
  ).map((text) => text.trim());
  assert.ok(names.includes("Drawer"));
  assert.deepEqual(
    names,
    names.toSorted((a, b) => a.localeCompare(b)),
  );
  const groups = async (name) =>
    (
      await page.locator(`aside nav[aria-label=${name}] p`).allTextContents()
    ).map((text) => text.trim());
  const letters = await groups("Components");
  assert.deepEqual(letters, [...new Set(names.map((name) => name[0]))]);
  // Nothing is wider than the screen, on a phone or a tablet.
  const { width, height } = page.viewportSize();
  for (const narrow of [390, 1024]) {
    await page.setViewportSize({ width: narrow, height });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      narrow,
    );
  }
  await page.setViewportSize({ width, height });
  // Three in a row on a wide screen, two on a tablet, and no row has a hole.
  for (const [wide, columns] of [
    [1440, 3],
    [800, 2],
  ]) {
    await page.setViewportSize({ width: wide, height });
    const grid = await page.locator(".docs-block").evaluate((el) => {
      const boxes = [...el.querySelectorAll(":scope > section > div")].map(
        (item) => item.getBoundingClientRect(),
      );
      const edge = el.getBoundingClientRect().right;
      return {
        columns: getComputedStyle(el).gridTemplateColumns.split(" ").length,
        // The last of a row, when the next one starts further to the left.
        holes: boxes.filter(
          ({ left, right }, index) =>
            !(boxes[index + 1]?.left > left) && edge - right > 1,
        ).length,
      };
    });
    assert.deepEqual(grid, { columns, holes: 0 });
  }
  await page.setViewportSize({ width, height });
  // Each is shown live, and no two share an id.
  await page.getByRole("button", { name: "Bold" }).click();
  await page.locator('[aria-label="Bold"][aria-pressed="true"]').waitFor();
  const ids = await page
    .locator("[id]")
    .evaluateAll((all) => all.map(({ id }) => id));
  assert.deepEqual(
    ids.filter((id, index) => ids.indexOf(id) !== index),
    [],
  );
  // The list beside a component has the way back to all of them.
  const all = page
    .locator("aside nav[aria-label=Components]")
    .getByRole("link", { name: "All", exact: true });
  assert.equal(await all.getAttribute("aria-current"), "page");
  await page.goto(`${ORIGIN}/docs/components/menu/`);
  await all.click();
  await page.waitForURL(/\/docs\/components\/?$/);
  // The docs and the hooks have a list of their own.
  await page.goto(`${ORIGIN}/docs/`);
  assert.deepEqual(await groups("Docs"), ["Getting started", "Frameworks"]);
  await page.goto(`${ORIGIN}/docs/hooks/`);
  assert.deepEqual(await groups("Hooks"), [
    "Browser",
    "Elements",
    "Timing",
    "Storage",
  ]);
  // Each hook is shown live too.
  assert.equal(
    await page.locator(".docs-block > section > div").count(),
    await page.locator("aside nav[aria-label=Hooks] div a").count(),
  );
  await page.getByRole("button", { name: "Trip to Namche" }).click();
  await page.getByRole("textbox", { name: "Title" }).waitFor();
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
  const spinner = page.locator("ui-select-status").getByText("Loading");
  await spinner.waitFor();
  await page.getByRole("option", { name: "Grace Hopper" }).waitFor();
  // Nothing is left of it above the first row.
  assert.equal(await page.locator("ui-select-status").isVisible(), false);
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

test("accordion: a panel moves when it is pressed, not as the page loads", async () => {
  for (const reducedMotion of ["no-preference", "reduce"]) {
    const { page, demos, done } = await open("accordion", { reducedMotion });
    const moves = () =>
      page.evaluate(
        () =>
          new Promise((resolve) => {
            const panel = document.querySelector(
              "main [data-slot=accordion-panel][data-open]",
            );
            const heights = new Set();
            const start = performance.now();
            // Played again from its start, as on a new page.
            panel.style.animation = "none";
            panel.getBoundingClientRect();
            panel.style.animation = "";
            const look = () => {
              heights.add(panel.getBoundingClientRect().height);
              if (performance.now() - start < 300) requestAnimationFrame(look);
              else resolve(heights.size > 1);
            };
            look();
          }),
      );
    assert.equal(await moves(), false);
    const second = demos.locator("[data-slot=accordion-trigger]").nth(1);
    const heights = await second.evaluate(
      (el) =>
        new Promise((resolve) => {
          const seen = new Set();
          const start = performance.now();
          const panel = document.querySelectorAll(
            "main [data-slot=accordion-panel]",
          )[1];
          el.click();
          const look = () => {
            seen.add(Math.round(panel.getBoundingClientRect().height));
            if (performance.now() - start < 400) requestAnimationFrame(look);
            else resolve([...seen].filter((height) => height > 0).length);
          };
          look();
        }),
    );
    if (reducedMotion === "reduce") assert.equal(heights, 1);
    else assert.ok(heights > 2);
    await done();
  }
});

test("accordion: one that closes as another opens moves nothing below", async () => {
  const { page, done } = await open("accordion");
  const heights = await page.evaluate(async () => {
    const root = document.querySelector("main [data-slot=accordion]");
    const before = root.offsetHeight;
    const list = [];
    root.querySelectorAll("[data-slot=accordion-trigger]")[1].click();
    const end = performance.now() + 400;
    while (performance.now() < end) {
      await new Promise(requestAnimationFrame);
      list.push(Math.abs(root.offsetHeight - before));
    }
    return list;
  });
  assert.ok(Math.max(...heights) <= 2, `moved ${Math.max(...heights)}px`);
  await done();
});

test("menu: a sheet is no wider than a drawer, and a submenu in it has a way back", async () => {
  const { page, done } = await open("menu");
  await page.getByRole("button", { name: "Options as a sheet" }).click();
  const menu = page.getByRole("menu").first();
  await menu.waitFor();
  assert.ok((await menu.boundingBox()).width <= 512);
  const back = page.getByRole("menuitem", { name: "Move to" });
  await back.click();
  const inbox = page.getByRole("menuitem", { name: "Inbox" });
  await inbox.waitFor();
  const [chevron, text] = await back.evaluate((e) => {
    const range = document.createRange();
    range.selectNodeContents(
      [...e.childNodes].find((n) => n.nodeType === 3 && n.data.trim()),
    );
    return [e.querySelector("svg"), range].map(
      (n) => n.getBoundingClientRect().x,
    );
  });
  assert.ok(chevron < text);
  const sub = page.getByRole("menu").last();
  assert.equal(
    await sub.evaluate((e) => getComputedStyle(e).borderTopWidth),
    "0px",
  );
  await back.click();
  await page.getByRole("menuitem", { name: "Rename" }).waitFor();
  await done();
});

test("command and menu: a link is a row like any other, and keys are at its end", async () => {
  const { page, done } = await open("command");
  const row = (root, name) => root.getByRole("option", { name }).first();
  const plain = await row(page, "Calendar").boundingBox();
  const link = row(page, "Dialog");
  assert.equal(await link.evaluate((e) => e.localName), "a");
  assert.equal((await link.boundingBox()).height, plain.height);
  await page.keyboard.press("ControlOrMeta+k");
  const search = page.getByRole("dialog", { name: "Search the docs" });
  const first = row(search, "Introduction");
  assert.ok((await first.boundingBox()).height < plain.height + 4);
  assert.equal(
    await first.evaluate((e) => getComputedStyle(e).display),
    "flex",
  );
  await page.goto(page.url().replace("/command", "/menu"));
  await page.getByRole("button", { name: "File" }).first().click();
  const item = page.getByRole("menuitem", { name: "New" }).first();
  const keys = item.locator("[data-slot=menu-shortcut]");
  const [box, end] = [await item.boundingBox(), await keys.boundingBox()];
  assert.ok(box.x + box.width - end.x - end.width < 12);
  await done();
});

test("docs: a component installs with either command, and the choice is kept", async () => {
  const { page, done } = await open("button");
  const install = page.locator("[data-install] > :visible");
  const command = install.locator("code:visible").first();
  const at = async (locator) => (await locator.boundingBox()).x;
  const ours = install.getByRole("tab", { name: "yaypril" });
  const theirs = install.getByRole("tab", { name: "shadcn" });
  const copy = install.getByRole("button", { name: "Copy command" });
  assert.ok((await at(ours)) < (await at(theirs)));
  assert.ok((await at(theirs)) < (await at(copy)));
  assert.equal(await command.textContent(), "npx yaypril@latest add button");
  await theirs.click();
  await install.getByRole("tab", { name: "pnpm" }).click();
  await page.goto(page.url().replace("/button", "/card"));
  await install.getByText("pnpm dlx shadcn@latest add").waitFor();
  assert.equal(
    await command.textContent(),
    `pnpm dlx shadcn@latest add ${SITE_URL}/r/card.json`,
  );
  await done();
});

test("docs: the Manual tab loads the files when it is opened", async () => {
  const { page, done } = await open("button");
  const install = page.locator("[data-install]");
  const files = install.locator("[data-files]");
  assert.equal(await files.locator("yp-code-block").count(), 0);
  await install.getByRole("tab", { name: "Manual" }).click();
  await files.getByText("components/ui/button.tsx").waitFor();
  await files.getByRole("button", { name: "Expand" }).first().click();
  await done();
});

test("docs: the page follows the framework chosen in the header", async () => {
  const { page, done } = await open("button");
  const install = page.locator("[data-install] > :visible");
  const demo = page.locator("[data-demo-tabs]").first();
  const usage = page.getByRole("heading", { name: "Usage" });
  const choose = async (name) => {
    await page
      .getByRole("banner")
      .getByRole("combobox", { name: "Framework" })
      .click();
    await page.getByRole("option", { name }).click();
  };
  const toc = page.getByRole("navigation", { name: "On this page" });
  assert.equal(await install.getAttribute("data-for"), "react");
  assert.equal(await toc.getByRole("link", { name: "Events" }).count(), 0);

  // Astro has files, code and props of its own.
  await demo.getByRole("tab", { name: "Code" }).click();
  await demo.getByText("export function").waitFor();
  await choose("Astro");
  assert.equal(await install.getAttribute("data-for"), "astro");
  await demo.getByText("Button.astro").waitFor();
  assert.equal(await demo.getByText("export function").isVisible(), false);
  await install.getByRole("tab", { name: "Manual" }).click();
  await install.getByText("npx astro add tailwind").waitFor();
  await install
    .getByText("src/components/ui/button/Button.astro")
    .first()
    .waitFor();
  assert.equal(await usage.count(), 1);
  assert.equal(await toc.getByRole("link", { name: "Usage" }).count(), 1);

  // The others have a prompt, and an example goes back to its preview.
  await choose("Vue");
  assert.equal(await install.getAttribute("data-for"), "vue");
  assert.equal(await install.getByRole("tab").count(), 0);
  assert.equal(await demo.getByRole("tab").count(), 0);
  await demo.getByRole("button", { name: "Save changes" }).waitFor();
  assert.equal(await usage.count(), 0);
  const text = await install.textContent();
  assert.match(text, /@ui-sdk\/vue/);
  // The docs it links to are pages this build has.
  const links = text.match(new RegExp(`${SITE_URL}[^\\s)]+`, "g"));
  assert.equal(links.length, 2);
  for (const link of links)
    assert.ok(existsSync(join(SITE, new URL(link).pathname)), link);
  // Its panel was hidden when the page loaded: Expand must still find what is cut off.
  const box = install.locator("yp-code-block-content").first();
  const cut = await box.evaluate((el) => el.clientHeight);
  await install.getByRole("button", { name: "Expand" }).click();
  await page.waitForFunction(
    ([el, was]) => el.clientHeight > was,
    [await box.elementHandle(), cut],
  );

  // It is remembered, and the guide of a framework chooses that one.
  await page.goto(`${ORIGIN}/docs/components/lightbox`);
  assert.equal(await install.getAttribute("data-for"), "vue");
  await page.goto(`${ORIGIN}/docs/react`);
  await choose("Svelte");
  await page.waitForURL("**/docs/svelte");
  await page.goto(`${ORIGIN}/docs/components/lightbox`);
  assert.equal(await install.getAttribute("data-for"), "svelte");
  await done();
});

test("button: an icon alone is in the middle", async () => {
  const { page, done } = await open("button");
  const off = await page
    .getByRole("button", { name: "Add", exact: true })
    .evaluateAll((buttons) =>
      buttons.map((button) => {
        const outer = button.getBoundingClientRect();
        const inner = button.querySelector("svg").getBoundingClientRect();
        return Math.abs(
          outer.left + outer.width / 2 - inner.left - inner.width / 2,
        );
      }),
    );
  assert.ok(off.length && off.every((each) => each < 1), off.join());
  await done();
});

test("date-picker: it is as wide as its field, also beside a clear button", async () => {
  const { page, done } = await open("date-picker");
  const wrong = await page.evaluate(() =>
    [...document.querySelectorAll("[data-demo-tabs] ui-date-picker")]
      .filter((el) => el.checkVisibility())
      .flatMap((el) => {
        const box = el.getBoundingClientRect();
        const field = el.closest("ui-field")?.getBoundingClientRect();
        const buttons = [
          ...el.querySelectorAll(
            "ui-date-picker-trigger > button, ui-date-picker-clear > button",
          ),
        ].filter((button) => button.checkVisibility());
        const end = Math.max(
          ...buttons.map((button) => button.getBoundingClientRect().right),
        );
        const fits =
          end <= box.right + 1 &&
          (!field || Math.abs(field.width - box.width) < 1);
        return fits ? [] : [el.textContent?.trim().slice(0, 40)];
      }),
  );
  assert.deepEqual(wrong, []);
  await done();
});

test("date-picker: a date can be typed, and far years come from a list", async () => {
  const { page, demos, done } = await open("date-picker");
  const popup = page.locator("ui-date-picker-content[data-open]");
  const value = (picker) => picker.evaluate((el) => el.value);
  const input = demos.locator("ui-date-picker-input input");
  await input.fill("7/4/2027");
  await input.press("Enter");
  const typed = demos
    .locator("ui-date-picker")
    .filter({ has: page.locator("ui-date-picker-input") });
  assert.equal(await value(typed), "2027-07-04");
  await input.press("Alt+ArrowDown");
  assert.equal(await popup.locator("[data-selected]").innerText(), "4");
  await page.keyboard.press("Escape");

  await demos.getByRole("button", { name: /^Date of birth/ }).click();
  await popup.getByLabel("Year").selectOption("1980");
  await popup.getByRole("grid", { name: "June 1980" }).waitFor();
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

test("tooltip: opens at once, or after its delay", async () => {
  const { page, demos, done } = await open("tooltip");
  const root = demos.locator("ui-tooltip");
  assert.equal(await root.first().getAttribute("delay"), "0");
  const tip = page.getByRole("tooltip");
  await root.first().locator("button").hover();
  await tip.first().waitFor({ timeout: 300 });
  await page.mouse.move(0, 0);
  await tip.first().waitFor({ state: "detached" });
  // Past the moment in which the next tooltip skips its delay.
  await page.waitForTimeout(1000);
  await demos.locator("ui-tooltip[delay='1000'] button").hover();
  await page.waitForTimeout(400);
  assert.equal(await tip.count(), 0);
  await tip.first().waitFor();
  await done();
});

test("lightbox: the page behind stays where it was", async () => {
  const { page, demos, done } = await open("lightbox");
  const group = lightboxGroup(page, demos).first();
  const triggers = group.locator("yp-lightbox-trigger button");
  const content = group.locator('[data-part="content"]');
  // The first picture is half above the top of the screen.
  await triggers.first().evaluate((el) => {
    const { top, height } = el.getBoundingClientRect();
    window.scrollBy({ top: top + height / 2, behavior: "instant" });
  });
  const places = () =>
    triggers.evaluateAll((all) =>
      all.map((el) => {
        const { x, y } = el.getBoundingClientRect();
        return [Math.round(x), Math.round(y)];
      }),
    );
  const before = await places();
  assert.ok(before[0][1] < 0);
  const last = (await triggers.count()) - 1;
  for (const item of [0, last]) {
    await triggers.first().evaluate((el) => el.click());
    await content.and(page.locator("[data-shown]")).waitFor();
    await group.evaluate((el, i) => el.api.goTo(i), item);
    assert.deepEqual(await places(), before);
    await page.keyboard.press("Escape");
    await content
      .and(page.locator("[data-open]"))
      .waitFor({ state: "detached" });
    assert.deepEqual(await places(), before);
  }
  await done();
});

test("lightbox: a trigger decides for its own item, over the Lightbox", async () => {
  const { page, demos, done } = await open("lightbox");
  const enlarged = async (lightbox, own = {}) => {
    const trigger = lightbox.locator("yp-lightbox-trigger button").last();
    await trigger.evaluate((el, attributes) => {
      const part = el.closest("yp-lightbox-trigger");
      for (const name of ["rounded", "bordered", "margin", "zoom"]) {
        if (name in attributes) part.setAttribute(name, attributes[name]);
        else part.removeAttribute(name);
      }
      el.click();
    }, own);
    const copy = lightbox.locator("yp-lightbox-frame > *");
    await copy.waitFor();
    await page.keyboard.press("+");
    const look = await copy.evaluate((el) => {
      const { borderTopWidth, borderTopLeftRadius } = getComputedStyle(el);
      const { width, height } = el.parentElement.getBoundingClientRect();
      return {
        border: borderTopWidth !== "0px",
        round: borderTopLeftRadius !== "0px",
        free: Math.round(Math.min(innerWidth - width, innerHeight - height)),
        zoomed: el.style.transform !== "",
      };
    });
    const zoom = lightbox.locator('[data-part="zoom-in-trigger"]');
    const buttons = await zoom.isVisible();
    await page.keyboard.press("Escape");
    await copy.waitFor({ state: "detached" });
    return { ...look, buttons };
  };
  const plain = demos
    .locator(
      "yp-lightbox[bordered='false'][zoom='true'][default-sidebar-open='false']",
    )
    .first();
  const none = { border: false, round: false, free: 0 };
  const zooms = { zoomed: true, buttons: true };
  const fixed = { zoomed: false, buttons: false };
  assert.deepEqual(await enlarged(plain), { ...none, ...zooms });
  assert.deepEqual(
    await enlarged(plain, {
      bordered: "true",
      rounded: "true",
      margin: "20",
      zoom: "false",
    }),
    { border: true, round: true, free: 40, ...fixed },
  );
  const kept = demos.locator("yp-lightbox[bordered='true']").first();
  assert.deepEqual(await enlarged(kept), {
    border: true,
    round: true,
    free: 64,
    ...zooms,
  });
  assert.deepEqual(
    await enlarged(kept, { bordered: "false", rounded: "false", margin: "0" }),
    { ...none, ...zooms },
  );
  const limited = demos.locator("yp-lightbox[zoom='false']").first();
  assert.deepEqual(await enlarged(limited), { ...none, ...fixed });
  assert.deepEqual(await enlarged(limited, { zoom: "true" }), {
    ...none,
    ...zooms,
  });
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

test("combobox: the create row lights up like the others, and adds the text", async () => {
  const { page, demos, done } = await open("combobox");
  const demo = demos.locator('[data-demo="combobox-create"]');
  await demo.getByRole("combobox").pressSequentially("des");
  const create = page.getByRole("option", { name: 'Create "des"' });
  await create.waitFor();
  const fill = (row) =>
    row.evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.keyboard.press("ArrowDown");
  const lit = await fill(page.getByRole("option", { name: "Design" }));
  assert.notEqual(await fill(create), lit);
  await page.keyboard.press("ArrowDown");
  assert.equal(await fill(create), lit);
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    () =>
      document.querySelector('[data-demo="combobox-create"] ui-combobox')
        .value === "des",
  );
  await done();
});

test("select and menu: the trigger shrinks while it is held, also as it opens", async () => {
  for (const [name, label] of [
    ["select", "Choose a role"],
    ["menu", "Actions"],
  ]) {
    const { page, demos, done } = await open(name, {
      reducedMotion: "no-preference",
    });
    const trigger = demos
      .locator(`[data-slot="${name}-trigger"]`)
      .filter({ hasText: label })
      .first();
    const el = await trigger.elementHandle();
    const scaleIs = (scale) =>
      page.waitForFunction(
        ([node, value]) => getComputedStyle(node).scale === value,
        [el, scale],
      );
    await trigger.hover();
    for (const open of ["true", "false"]) {
      await page.mouse.down();
      await scaleIs("0.99");
      assert.equal(await el.getAttribute("aria-expanded"), open);
      await page.mouse.up();
      await scaleIs("none");
    }
    await done();
  }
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

test("switch: a click leaves no focus outline", async () => {
  const { page, demos, done } = await open("switch");
  // Held as an element: the selector would move on once the click checks it.
  const toggle = await demos
    .locator("ui-switch:not([data-checked]):not([data-disabled])")
    .first()
    .elementHandle();
  const outline = () =>
    toggle.evaluate((el) => getComputedStyle(el).outlineStyle);
  await toggle.scrollIntoViewIfNeeded();
  // On, then off again.
  await toggle.click();
  await toggle.click();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(500);
  assert.equal(await outline(), "none");
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await page.waitForTimeout(500);
  assert.equal(await outline(), "solid");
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
  // Also on a page whose link is far away.
  await page.goto(`${ORIGIN}/docs/components/accordion/`);
  assert.equal(await list.evaluate((el) => el.scrollTop), before);
  await done();
});

test("avatar: no broken image shows before its script runs", async () => {
  const page = await browser.newPage();
  await page.route(`${ORIGIN}/**`, serve);
  await page.route(`${ORIGIN}/**/*.js`, (route) => route.abort());
  await page.goto(`${ORIGIN}/docs/components/avatar`);
  const image = page.locator("article ui-avatar > img").first();
  assert.equal(
    await image.evaluate((img) => getComputedStyle(img).opacity),
    "0",
  );
  await page.close();
});

test("avatar: a spinner takes the place of its picture while it is pending", async () => {
  const { page, demos, done } = await open("avatar");
  const avatar = demos.locator('[data-demo="pending"]');
  const look = () =>
    avatar.evaluate((el) => ({
      picture: getComputedStyle(el.querySelector("img")).opacity,
      spinner: el.querySelector(".animate-spin").checkVisibility(),
    }));
  assert.deepEqual(await look(), { picture: "1", spinner: false });
  await demos.locator('[data-demo="upload"]').click();
  assert.deepEqual(await look(), { picture: "0", spinner: true });
  await page.waitForFunction(() => !document.querySelector("[data-pending]"));
  assert.deepEqual(await look(), { picture: "1", spinner: false });
  await done();
});

test("docs: the icon of the tab changes nothing but its eyes", async () => {
  const { page, done } = await open("button", {
    reducedMotion: "no-preference",
  });
  await page.waitForFunction(() =>
    document.querySelector("link[rel=icon]").href.startsWith("data:"),
  );
  const [still, alive] = await page.evaluate(async () => {
    const { href } = document.querySelector("link[rel=icon]");
    const shapes = async (url) => {
      const source = await (await fetch(url)).text();
      const svg = new DOMParser().parseFromString(source, "image/svg+xml");
      svg.querySelector("path").remove();
      return svg.documentElement.innerHTML;
    };
    return Promise.all(["/favicon.svg", href].map(shapes));
  });
  assert.equal(alive, still);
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

test("alert dialog: only an answer or Escape closes it, and it waits for its action", async () => {
  const { page, demos, done } = await open("alert-dialog");
  const dialog = page.getByRole("alertdialog");
  await demos.getByRole("button", { name: "Delete project" }).click();
  await dialog.waitFor();
  assert.equal(
    await page.evaluate(() => document.activeElement.textContent.trim()),
    "Cancel",
  );
  await page.mouse.click(5, 5);
  assert.ok(await dialog.isVisible(), "a press outside leaves it open");
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });

  await demos.getByRole("button", { name: "Archive project" }).click();
  const answer = dialog.getByRole("button", { name: "Archive" });
  await answer.click();
  assert.equal(await answer.getAttribute("aria-busy"), "true");
  await page.keyboard.press("Escape");
  assert.ok(await dialog.isVisible(), "it stays while the action runs");
  await dialog.waitFor({ state: "hidden" });
  await done();
});

test("calendar: moves by month, picks a day and says which", async () => {
  const { demos, done } = await open("calendar");
  const calendar = demos.locator('[data-demo="calendar-event"]');
  await calendar.getByRole("button", { name: "Next month" }).click();
  await calendar.getByText("November 2026").first().waitFor();
  await calendar.getByText("12", { exact: true }).click();
  await demos.getByText("You picked 2026-11-12.").waitFor();
  await done();
});

test("pagination: goes to a page and says which, and its links work without a script", async () => {
  const { demos, done } = await open("pagination");
  const pages = demos.locator('[data-demo="pagination-event"]');
  await pages.getByText("Next", { exact: true }).click();
  await demos.getByText("Page 2 of 8.").waitFor();
  assert.equal(
    (await pages.locator("[aria-current=page]").textContent()).trim(),
    "2",
  );
  assert.equal(
    await demos.locator('a[href="?page=3#links"]').first().isVisible(),
    true,
  );
  await done();
});

test("progress: follows its value", async () => {
  const { demos, done } = await open("progress");
  const bar = demos
    .locator('[data-demo="progress-live"]')
    .getByRole("progressbar");
  await demos.getByRole("button", { name: "Send next" }).click();
  assert.equal(await bar.getAttribute("aria-valuenow"), "1");
  await done();
});

test("slider: the keys move it, and every thumb has a name", async () => {
  const { page, demos, done } = await open("slider");
  const size = demos.getByRole("slider", { name: "Font size" });
  await size.focus();
  await page.keyboard.press("ArrowRight");
  await demos.getByText("Saved at 40.").waitFor();
  for (const name of ["Lowest price", "Highest price"])
    assert.equal(await demos.getByRole("slider", { name }).count(), 1);
  await done();
});

test("toggle: stays pressed, and a group says what is on", async () => {
  const { demos, done } = await open("toggle");
  const group = demos.locator('[data-demo="toggle-event"]');
  const bold = group.getByRole("button", { name: "Bold" });
  await bold.click();
  assert.equal(await bold.getAttribute("aria-pressed"), "true");
  await group.getByRole("button", { name: "Italic" }).click();
  await demos.getByText("On: bold, italic.").waitFor();
  await done();
});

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
