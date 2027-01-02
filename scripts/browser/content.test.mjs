/** What shows something, and the hooks. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { ORIGIN, serve } from "../site.mjs";
import {
  browser,
  checkPattern,
  chooseFramework,
  open,
  openPage,
  roundSides,
  savesOf,
} from "./astro.mjs";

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

test("copy button: copies, and shows it for a moment", async () => {
  const { page, demos, done } = await open("copy-button");
  const press = () =>
    demos.getByRole("button", { name: "Copy command" }).first().click();
  const copied = demos.locator("yp-copy-button[data-copied]");
  // There is no clipboard on a page without https, so it does not say that it copied.
  await press();
  await page.waitForTimeout(200);
  assert.equal(await copied.count(), 0);
  await page.evaluate(() => {
    const writeText = async (text) => {
      window.written = text;
    };
    Object.defineProperty(navigator, "clipboard", { value: { writeText } });
  });
  await press();
  await copied.waitFor({ state: "attached" });
  assert.equal(
    await page.evaluate(() => window.written),
    "pnpm add @ui-sdk/web",
  );
  await copied.waitFor({ state: "detached" });
  await done();
});

test("button group: only its ends are round, also with a menu at the end", async () => {
  const { page, demos, done } = await open("button-group");
  const save = demos.getByRole("button", { name: "Save", exact: true }).first();
  const more = demos.getByRole("button", { name: "More ways to save" }).first();
  const ends = async () => [await roundSides(save), await roundSides(more)];
  assert.deepEqual(await ends(), ["start", "end"]);
  await more.click();
  await page.getByRole("menu").waitFor();
  assert.deepEqual(await ends(), ["start", "end"]);
  assert.equal(await roundSides(page.getByRole("menu")), "both");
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
  assert.equal(
    await week.locator('[data-slot="message-reactions"]').isVisible(),
    false,
  );
  await pick(week, "👍");
  assert.deepEqual(await given(week), [["👍1", "true"]]);
  await pick(week, "👍");
  assert.equal(
    await week.locator('[data-slot="message-reactions"]').isVisible(),
    false,
  );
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
  assert.equal(
    await chosen.locator('[data-slot="message-reactions"]').isVisible(),
    false,
  );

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
  const saves = await savesOf(page);
  await page
    .getByRole("textbox", { name: "Trip notes" })
    .pressSequentially("socks", { delay: 30 });
  await page.getByText("Typing…", { exact: true }).waitFor();
  await page.getByText("Saved 5 characters, once.").waitFor();
  assert.deepEqual(await saves(), ["Saved 5 characters, once."]);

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

test("avatar: no broken image shows before its script runs", async () => {
  const page = await browser.newPage();
  await chooseFramework(page, "astro");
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

test("table: only an overflowing one takes focus", async () => {
  const { demos, done } = await open("table");
  const scroller = demos.locator("yp-table").first();
  assert.equal(await scroller.getAttribute("tabindex"), null);
  await scroller.evaluate((el) => {
    el.style.width = "80px";
  });
  await demos.locator("yp-table[tabindex='0']").first().waitFor();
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
