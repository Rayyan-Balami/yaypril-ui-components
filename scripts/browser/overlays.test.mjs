/** What opens over the page. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { ORIGIN, SITE } from "../site.mjs";
import { assertBold, checkPattern, open, swipe } from "./astro.mjs";

/** The lightboxes that hold at least three items. */
const lightboxGroup = (page, demos) =>
  demos
    .locator("yp-lightbox")
    .filter({ has: page.locator("yp-lightbox-trigger").nth(2) });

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
  assert.equal(
    (await page.locator('[data-slot="sidebar-inner"]').boundingBox()).x,
    8,
  );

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
  // A swipe brings the page back, when it is long enough and goes that way.
  await trigger.click();
  await page.locator("yp-sidebar-inset[inert]").waitFor();
  const layout = page.locator("yp-sidebar");
  for (const by of [-30, 120]) await swipe(layout, by);
  assert.equal(await layout.getAttribute("data-pushed"), "");
  await swipe(layout, -120);
  await page.locator("yp-sidebar-inset:not([inert])").waitFor();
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

test("lightbox: the sidebar takes room on a wide screen, and lies on top on a small one", async () => {
  const { page, demos, done } = await open("lightbox");
  const group = demos
    .locator('yp-lightbox[default-sidebar-open="true"]')
    .first();
  const content = group.locator('[data-part="content"]');
  const inset = (px) =>
    content
      .and(page.locator(`[style*="--lightbox-inset: ${px}px"]`))
      .waitFor({ timeout: 2000 });
  await group.locator("yp-lightbox-trigger button").first().click();
  await inset(176);
  await page.setViewportSize({ width: 600, height: 800 });
  await inset(0);
  await page.setViewportSize({ width: 1280, height: 800 });
  await inset(176);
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
