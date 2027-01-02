/** What people fill in or choose with. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { open, openPage, scrolls } from "./astro.mjs";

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
  const year = popup.getByRole("button", { name: "Year: 1994" });
  await year.click();
  // The search opens empty, not with the year in it.
  await page.keyboard.type("198");
  const years = page.getByRole("option").filter({ visible: true });
  await years.filter({ hasText: "1994" }).waitFor({ state: "hidden" });
  assert.equal(await years.count(), 10);
  await years.filter({ hasText: "1980" }).click();
  await popup.getByRole("grid", { name: "June 1980" }).waitFor();
  // The step buttons move the lists too.
  await popup.getByRole("button", { name: "Previous month" }).click();
  await popup.getByRole("button", { name: "Month: May" }).waitFor();
  await popup.getByRole("button", { name: "Year: 1980" }).waitFor();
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

test("lists: one stays still under the mouse, and the arrow keys scroll it", async () => {
  for (const name of ["combobox", "select"]) {
    const { page, demos, done } = await open(name);
    await demos.locator(`[data-slot="${name}-trigger"]`).first().click();
    const list = page.getByRole("listbox").filter({ visible: true });
    assert.deepEqual(
      await scrolls(page, list),
      { lit: 2, mouse: 0, keys: true },
      name,
    );
    await done();
  }
});

test("combobox: opened again, the search is empty and the value stays", async () => {
  const { page, demos, done } = await open("combobox");
  const trigger = demos.getByRole("button", { name: /^Country/ }).first();
  await trigger.click();
  await page.keyboard.type("nep");
  await page.getByRole("option", { name: "Nepal" }).click();
  await page.getByRole("option").first().waitFor({ state: "hidden" });
  await trigger.click();
  const search = page
    .getByPlaceholder("Search countries")
    .filter({ visible: true });
  assert.equal(await search.inputValue(), "");
  assert.match(await trigger.textContent(), /Nepal/);
  const nepal = page.getByRole("option", { name: "Nepal" });
  assert.equal(await nepal.getAttribute("aria-selected"), "true");
  await page.keyboard.type("ja");
  await page.getByRole("option", { name: "Japan" }).click();
  await page.waitForFunction(
    (el) => el.textContent.includes("Japan"),
    await trigger.elementHandle(),
  );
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

test("calendar: moves by month, picks a day and says which", async () => {
  const { demos, done } = await open("calendar");
  const calendar = demos.locator('[data-demo="calendar-event"]');
  await calendar.getByRole("button", { name: "Next month" }).click();
  await calendar.getByText("November 2026").first().waitFor();
  await calendar.getByText("12", { exact: true }).click();
  await demos.getByText("You picked 2026-11-12.").waitFor();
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

test("date-picker: on a small screen the presets are a combobox", async () => {
  const { page, demos, done } = await open("date-picker", {
    viewport: { width: 390, height: 780 },
  });
  await page.clock.setFixedTime(new Date("2026-10-16T10:00:00"));
  const picker = demos.locator("ui-date-picker:has(yp-date-picker-presets)");
  for (const [index, name] of [
    [0, "Tomorrow"],
    [1, "Last 7 days"],
  ]) {
    const trigger = picker.nth(index).locator("ui-date-picker-trigger button");
    await trigger.click();
    const quick = page
      .getByRole("button", { name: /^Quick dates/ })
      .filter({ visible: true });
    await quick.waitFor();
    assert.equal(
      await page
        .getByRole("button", { name })
        .filter({ visible: true })
        .count(),
      0,
    );
    await quick.click();
    await page.getByRole("option", { name }).click();
    await page.waitForFunction(
      (el) => /\d/.test(el.textContent),
      await trigger.elementHandle(),
    );
    if (!(await quick.count())) await trigger.click();
    assert.equal((await quick.innerText()).trim(), name);
    // A date that is none of them leaves none chosen.
    const day = (date) =>
      page.getByRole("gridcell", { name: date }).filter({ visible: true });
    await day(/October 12,/)
      .first()
      .click();
    if (name === "Last 7 days")
      await day(/October 14,/)
        .first()
        .click();
    if (!(await quick.count())) await trigger.click();
    assert.equal((await quick.innerText()).trim(), "Quick dates");
    await page.keyboard.press("Escape");
  }
  await done();
});

test("calendar: a range is round where a month stops", async () => {
  const { demos, done } = await open("calendar");
  const calendar = demos.locator('ui-calendar[months="2"]').first();
  await calendar.getByRole("button", { name: /next/i }).click();
  await calendar.locator('[data-value="2026-12-10"]').click();
  await calendar.locator('[data-value="2027-01-20"]').click();
  const round = await calendar.evaluate((el) =>
    [
      ["2026-12-31", "borderTopRightRadius"],
      ["2027-01-01", "borderTopLeftRadius"],
    ].map(([day, corner]) => {
      const cell = el.querySelector(
        `[data-value="${day}"]:not([data-outside])`,
      );
      return getComputedStyle(cell)[corner] !== "0px";
    }),
  );
  assert.deepEqual(round, [true, true]);
  // A month with fewer weeks is not stretched to the one beside it.
  const heights = await calendar
    .locator('[data-slot="calendar-day"]')
    .evaluateAll((days) => [...new Set(days.map((day) => day.offsetHeight))]);
  assert.equal(heights.length, 1);
  await done();
});
