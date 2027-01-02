/** The site itself: its pages, its docs and the examples in them. */
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { SITE_URL } from "../../apps/www/src/lib/site.ts";
import { ORIGIN, SITE, serve } from "../site.mjs";
import {
  assertBold,
  browser,
  chooseFramework,
  open,
  openPage,
  ROOT,
  roundSides,
  serveSdk,
} from "./astro.mjs";

/** Demos that show what happens when a file is not there. */
const MISSING = /missing-(avatar|image)/;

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

test("site: On this page is whole before any other script runs", async () => {
  for (const framework of ["react", "astro"]) {
    const page = await browser.newPage({
      viewport: { width: 1400, height: 800 },
    });
    await chooseFramework(page, framework);
    await page.route(`${ORIGIN}/**`, serve);
    // Module scripts run after the page is first drawn, so this is that first picture.
    const path = "/docs/components/button/";
    const html = readFileSync(join(SITE, path, "index.html"), "utf8");
    await page.route(ORIGIN + path, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: html.replaceAll('type="module"', 'type="off"'),
      }),
    );
    await page.goto(ORIGIN + path);
    const toc = page.getByRole("navigation", { name: "On this page" });
    const names = await toc.locator("a[data-depth='2']").allInnerTexts();
    assert.ok(names.length > 3);
    assert.deepEqual(names, [...new Set(names)], framework);
    for (const line of await toc.locator("path").all())
      if (await line.evaluate((el) => !!el.closest("[data-toc-list]")))
        assert.match((await line.getAttribute("d")) ?? "", /^M.+L/);
    await page.close();
  }
});

test("site: button groups with a menu are round at both ends, in the header and in a React example", async () => {
  const page = await browser.newPage();
  await chooseFramework(page, "react");
  await page.route(`${ORIGIN}/**`, serve);
  await page.goto(`${ORIGIN}/docs/components/button-group/`);
  // The first menu of the page has its script after it, in the group.
  const actions = page
    .getByRole("group", { name: "Page actions" })
    .getByRole("button");
  assert.equal(await roundSides(actions.first()), "start");
  assert.equal(await roundSides(actions.last()), "end");
  const more = page
    .getByRole("button", { name: "More ways to save" })
    .locator("visible=true");
  const menu = page.getByRole("menu");
  // The example can be pressed once React has started.
  await more.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => !document.querySelector("astro-island[ssr]:has([aria-haspopup])"),
  );
  await more.click();
  await menu.waitFor();
  assert.equal(await roundSides(more), "end");
  assert.equal(await roundSides(menu), "both");
  await page.close();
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
    "Storage",
    "Browser",
    "Timing",
    "Elements",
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

test("docs: a component installs with either command, and the choice is kept", async () => {
  const { page, done } = await open("button", { framework: "react" });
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
  const { page, done } = await open("button", { framework: "react" });
  const install = page.locator("[data-install]");
  const files = install.locator("[data-files]");
  assert.equal(await files.locator("yp-code-block").count(), 0);
  await install.getByRole("tab", { name: "Manual" }).click();
  await files.getByText("components/ui/button.tsx").waitFor();
  await files.getByRole("button", { name: "Expand" }).first().click();
  await done();
});

test("docs: the page follows the framework chosen in the header", async () => {
  const { page, done } = await open("button", { framework: "react" });
  const install = page.locator("[data-install] > :visible");
  const demo = page.locator("[data-demo-tabs]").first();
  const usage = page.getByRole("heading", { name: "Usage" });
  const choose = async (name) => {
    await page
      .getByRole("banner")
      .getByRole("combobox", { name: "Framework" })
      .click();
    const loaded = page.waitForEvent("load");
    await page.getByRole("option", { name }).click();
    await loaded;
  };
  const toc = page.getByRole("navigation", { name: "On this page" });
  assert.equal(await install.getAttribute("data-for"), "react");
  assert.equal(await toc.getByRole("link", { name: "Events" }).count(), 0);

  // Astro has files, code and props of its own.
  await demo.getByRole("tab", { name: "Code" }).click();
  await demo.getByText("export function").waitFor();
  await choose("Astro");
  assert.equal(await install.getAttribute("data-for"), "astro");
  await demo.getByRole("tab", { name: "Code" }).click();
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

test("docs: an example runs in React, and in Astro for who chose Astro", async () => {
  for (const [framework, react] of [
    ["react", true],
    ["vue", true],
    ["astro", false],
  ]) {
    const { page, demos, done } = await open("switch", { framework });
    const scripts = [];
    page.on("request", (request) => scripts.push(request.url()));
    await page.reload({ waitUntil: "networkidle" });
    assert.equal((await demos.locator("astro-island").count()) > 0, react);
    assert.equal((await demos.locator("ui-switch").count()) > 0, !react);
    // React is not even loaded for Astro.
    assert.equal(
      scripts.some((url) => url.includes("ReactExample")),
      react,
    );
    // It works, so it has started.
    const input = demos.getByRole("switch").first();
    const before = await input.getAttribute("aria-checked");
    await input.click();
    assert.notEqual(await input.getAttribute("aria-checked"), before);
    await done();
  }
});

test("every component page: no errors, no sideways scroll on a phone", async () => {
  const names = readdirSync(join(ROOT, "apps/www/src/content/docs/components"))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(".mdx", ""));
  const problems = [];
  const jobs = names.flatMap((name) => [
    [name, "react"],
    [name, "astro"],
  ]);
  const check = async ([name, framework]) => {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    await chooseFramework(page, framework);
    page.on("pageerror", (error) =>
      problems.push(`${name} in ${framework}: ${error.message}`),
    );
    page.on("response", (response) => {
      if (response.status() >= 400 && !MISSING.test(response.url()))
        problems.push(
          `${name} in ${framework}: ${response.status()} ${response.url()}`,
        );
    });
    await page.route(`${ORIGIN}/**`, serve);
    await page.route(`${ORIGIN}/__sdk/**`, serveSdk);
    await page.goto(`${ORIGIN}/docs/components/${name}`, {
      waitUntil: "load",
    });
    const over = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    if (over > 0)
      problems.push(`${name} in ${framework}: scrolls sideways by ${over}px`);
    await page.close();
  };
  const visit = async () => {
    while (jobs.length) await check(jobs.shift());
  };
  await Promise.all([visit(), visit(), visit()]);
  assert.deepEqual(problems, []);
});
