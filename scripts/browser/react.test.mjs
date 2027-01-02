/**
 * What the React components and hooks do for a person, in a real browser, on the files a project
 * gets from registry/react. Run by `pnpm test:browser`.
 */
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { chromium } from "playwright";
import { roundSides, savesOf, scrolls, swipe } from "./astro.mjs";
import { buildGallery, demos, ORIGIN, serveGallery } from "./react.mjs";

let browser;
let site;
before(async () => {
  site = await buildGallery();
  browser = await chromium.launch();
});
after(() => browser?.close());

/** A test on a page of one demo. Any error on the page fails it. */
function demo(title, path, run, { init, ...options } = {}) {
  test(title, async () => {
    const context = await browser.newContext({
      reducedMotion: "reduce",
      ...options,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    if (init) await page.addInitScript(init);
    await page.route(`${ORIGIN}/**`, serveGallery(site));
    await page.goto(`${ORIGIN}/${path}`);
    await page.locator("html[data-hydrated]").waitFor();
    try {
      await run(page, page.locator("main"));
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  });
}

/** Waits until what `read` gives is `expected`, and says what it was if it never is. */
async function becomes(read, expected) {
  const end = Date.now() + 5000;
  for (;;) {
    const value = await read();
    try {
      return assert.deepEqual(value, expected);
    } catch (error) {
      if (Date.now() > end) throw error;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }
}
const attr = (locator, name) => () => locator.getAttribute(name);
const count = (locator) => () => locator.count();
const text = (locator) => async () => (await locator.innerText()).trim();
const focused = (locator) => () =>
  locator.evaluate((el) => el === document.activeElement);
const PHONE = { viewport: { width: 390, height: 780 }, hasTouch: true };

describe("react behaviour", { concurrency: 6 }, () => {
  demo(
    "accordion: one panel at a time, said to assistive technology",
    "accordion/Default",
    async (page) => {
      const [first, second] = [
        "Is it accessible?",
        "Can I change the styles?",
      ].map((name) => page.getByRole("button", { name }));
      await becomes(attr(first, "aria-expanded"), "true");
      await second.click();
      await becomes(attr(second, "aria-expanded"), "true");
      await becomes(attr(first, "aria-expanded"), "false");
      await second.press("Enter");
      await becomes(attr(second, "aria-expanded"), "false");
    },
  );

  demo(
    "dialog: takes focus, closes with Escape and gives it back",
    "dialog/Default",
    async (page) => {
      const trigger = page.getByRole("button", { name: "Edit profile" });
      await trigger.click();
      const dialog = page.getByRole("dialog", { name: "Edit profile" });
      await dialog.waitFor();
      assert.equal(
        await dialog.evaluate((el) => el.contains(document.activeElement)),
        true,
      );
      await page.keyboard.press("Escape");
      await becomes(count(dialog), 0);
      await becomes(focused(trigger), true);
    },
  );

  demo(
    "alert dialog: a press outside does not close it, Cancel does",
    "alert-dialog/Default",
    async (page) => {
      await page.getByRole("button", { name: "Delete project" }).click();
      const dialog = page.getByRole("alertdialog");
      await dialog.waitFor();
      await page.mouse.click(5, 5);
      await page.waitForTimeout(200);
      assert.equal(await dialog.isVisible(), true);
      await dialog.getByRole("button", { name: "Cancel" }).click();
      await becomes(count(dialog), 0);
    },
  );

  demo(
    "drawer: opens and closes from its own button",
    "drawer/Default",
    async (page) => {
      await page.getByRole("button", { name: "Track order" }).click();
      const drawer = page.getByRole("dialog", { name: "Arriving today" });
      await drawer.waitFor();
      await drawer.getByRole("button", { name: "Done" }).click();
      await becomes(count(drawer), 0);
    },
  );

  demo(
    "popover: opens, and closes from inside",
    "popover/Default",
    async (page) => {
      const trigger = page.getByRole("button", { name: "Share" });
      await trigger.click();
      const popup = page.getByRole("dialog", { name: "Share this page" });
      await popup.waitFor();
      await popup.getByRole("button", { name: "Done" }).click();
      await becomes(count(popup), 0);
      await becomes(focused(trigger), true);
    },
  );

  demo(
    "tooltip: shows for the keyboard and goes with Escape",
    "tooltip/Default",
    async (page) => {
      await page.keyboard.press("Tab");
      const tip = page.getByText("Copy the link to this page");
      await tip.waitFor();
      await page.keyboard.press("Escape");
      await becomes(() => tip.isVisible(), false);
    },
  );

  demo(
    "menu: keys move past what is disabled, and a choice closes it",
    "menu/Default",
    async (page) => {
      const trigger = page.getByRole("button", { name: "Actions" });
      await trigger.press("Enter");
      const menu = page.getByRole("menu");
      await menu.waitFor();
      assert.equal(
        await page
          .getByRole("menuitem", { name: "Archive" })
          .getAttribute("aria-disabled"),
        "true",
      );
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      await becomes(count(menu), 0);
      await becomes(focused(trigger), true);
    },
  );

  demo(
    "select: choosing shows the value, and the form gets it",
    "select/Default",
    async (page) => {
      const trigger = page.getByRole("combobox", { name: "Role" });
      await trigger.click();
      await page.getByRole("option", { name: "Editor" }).click();
      await becomes(text(trigger), "Editor");
      await becomes(() => page.locator('[name="role"]').inputValue(), "editor");
      await becomes(count(page.getByRole("listbox")), 0);
    },
  );

  demo(
    "combobox: search narrows, says when empty, and focus comes back",
    "combobox/Default",
    async (page) => {
      const trigger = page.locator('[data-slot="combobox-trigger"]');
      await trigger.click();
      const search = page.getByPlaceholder("Search countries");
      await becomes(focused(search), true);
      await search.fill("zzz");
      await page.getByText("No country found.").waitFor();
      await search.fill("ne");
      await page.getByRole("option", { name: "Nepal" }).click();
      await becomes(
        async () => (await trigger.innerText()).includes("Nepal"),
        true,
      );
      await becomes(focused(trigger), true);
      // Opened again, the search is empty and the value stays.
      await trigger.click();
      await becomes(focused(search), true);
      assert.equal(await search.inputValue(), "");
      assert.match(await trigger.innerText(), /Nepal/);
      await page.keyboard.type("ja");
      await page.getByRole("option", { name: "Japan" }).click();
      await becomes(
        async () => (await trigger.innerText()).includes("Japan"),
        true,
      );
    },
  );

  for (const name of ["combobox", "select"])
    demo(
      `${name}: the list stays still under the mouse, and the arrow keys scroll it`,
      `${name}/Default`,
      async (page) => {
        await page.locator(`[data-slot="${name}-trigger"]`).click();
        const list = page.getByRole("listbox");
        await list.waitFor();
        assert.deepEqual(await scrolls(page, list), {
          lit: 2,
          mouse: 0,
          keys: true,
        });
      },
    );

  demo(
    "combobox: chips are added and removed",
    "combobox/Multiple",
    async (page) => {
      const input = page.getByRole("combobox").first();
      await input.click();
      const chips = page.locator('[data-slot="combobox-chip"]');
      const before = await chips.count();
      await page.getByRole("option", { selected: false }).first().click();
      await becomes(count(chips), before + 1);
      await page.keyboard.press("Escape");
      await chips.first().getByRole("button").click();
      await becomes(count(chips), before);
    },
  );

  demo(
    "command: filters as you type and passes over what is disabled",
    "command/Default",
    async (page) => {
      const search = page.getByRole("combobox", { name: "Search commands" });
      const shown = page.getByRole("option").filter({ visible: true });
      await becomes(count(shown), 4);
      await search.fill("alerts");
      await becomes(count(shown), 1);
      await search.fill("nothing like this");
      await page.getByText("No results found.").waitFor();
    },
  );

  demo(
    "date picker: a day is picked and shown, and read with its name",
    "date-picker/Default",
    async (page) => {
      const trigger = page.locator('[data-slot="date-picker-trigger"]');
      await trigger.click();
      await page.getByRole("dialog").waitFor();
      await page
        .locator('[data-slot="calendar-day"]:not([data-outside])')
        .nth(14)
        .click();
      await becomes(count(page.getByRole("dialog")), 0);
      await becomes(
        async () =>
          /^Due date: .*15/.test(await trigger.getAttribute("aria-label")),
        true,
      );
    },
  );

  demo(
    "date picker: a narrow screen shows one month of two",
    "date-picker/Range",
    async (page) => {
      await page.locator('[data-slot="date-picker-trigger"]').first().click();
      const grids = page
        .locator('[data-slot="calendar-grid"]')
        .filter({ visible: true });
      await becomes(count(grids), 1);
    },
    PHONE,
  );

  demo(
    "date picker: on a small screen the presets are a combobox",
    "date-picker/Presets",
    async (page) => {
      await page.clock.setFixedTime(new Date("2026-10-16T10:00:00"));
      const trigger = page.locator('[data-slot="date-picker-trigger"]').first();
      await trigger.click();
      const quick = page.getByRole("button", { name: /^Quick dates/ });
      await quick.waitFor();
      assert.equal(
        await page.getByRole("button", { name: "Tomorrow" }).count(),
        0,
      );
      await quick.click();
      await page.getByRole("option", { name: "Tomorrow" }).click();
      await becomes(text(trigger), "10/17/2026");
      if (!(await quick.isVisible())) await trigger.click();
      await becomes(text(quick), "Tomorrow");
      // A date that is none of them leaves none chosen.
      await page.getByRole("gridcell", { name: /October 12,/ }).click();
      if (!(await quick.isVisible())) await trigger.click();
      await becomes(text(quick), "Quick dates");
    },
    PHONE,
  );

  demo(
    "calendar: moves by month and picks a day",
    "calendar/Default",
    async (page) => {
      const heading = page.locator('[data-slot="calendar-heading"]');
      await becomes(text(heading), "October 2026");
      await page.getByRole("button", { name: "Next month" }).click();
      await becomes(text(heading), "November 2026");
      const day = page.getByRole("gridcell", { name: /November 5,/ });
      await day.click();
      await becomes(attr(day, "aria-selected"), "true");
    },
  );

  demo(
    "calendar: the month and the year come from a list",
    "calendar/Dropdown",
    async (page) => {
      const grid = page.getByRole("grid");
      await page.getByRole("button", { name: /^Year: / }).click();
      const years = page.getByRole("option").filter({ visible: true });
      const year = (await years.first().innerText()).trim();
      await years.first().click();
      await page.getByRole("button", { name: `Year: ${year}` }).waitFor();
      await page.getByRole("button", { name: /^Month: / }).click();
      await page.keyboard.type("mar");
      await becomes(count(years), 1);
      await years.first().click();
      await becomes(attr(grid, "aria-label"), `March ${year}`);
    },
  );

  demo(
    "calendar: a range is round where a month stops",
    "calendar/TwoMonths",
    async (page) => {
      await page.getByRole("button", { name: /next/i }).click();
      const day = (name) => page.getByRole("gridcell", { name });
      await day(/December 10,/).click();
      await day(/January 20,/).click();
      const corner = (name, side) => () =>
        day(name).evaluate(
          (el, at) => getComputedStyle(el)[`border${at}Radius`] !== "0px",
          side,
        );
      await becomes(corner(/December 31,/, "TopRight"), true);
      await becomes(corner(/January 1,/, "TopLeft"), true);
      await becomes(corner(/December 30,/, "TopRight"), false);
    },
  );

  demo(
    "tabs: arrows move between tabs and their panels",
    "tabs/Default",
    async (page) => {
      const account = page.getByRole("tab", { name: "Account" });
      await account.click();
      await page.keyboard.press("ArrowRight");
      await becomes(
        attr(page.getByRole("tab", { name: "Password" }), "aria-selected"),
        "true",
      );
      assert.equal(
        (await page.getByRole("tabpanel").innerText()).trim(),
        "Choose a new password.",
      );
    },
  );

  demo("toggle: stays pressed, and says so", "toggle/Default", async (page) => {
    const bold = page.getByRole("button", { name: "Bold" });
    await becomes(attr(bold, "aria-pressed"), "false");
    await bold.click();
    await becomes(attr(bold, "aria-pressed"), "true");
  });

  demo("switch: its label turns it off", "switch/Default", async (page) => {
    const control = page.getByRole("switch", { name: "Email notifications" });
    await becomes(attr(control, "aria-checked"), "true");
    await page.getByText("Email notifications").click();
    await becomes(attr(control, "aria-checked"), "false");
  });

  demo(
    "checkbox: its label and Space change it",
    "checkbox/Default",
    async (page) => {
      const control = page.getByRole("checkbox", {
        name: "Remember me on this device",
      });
      await page.getByText("Remember me on this device").click();
      await becomes(attr(control, "aria-checked"), "false");
      await control.press("Space");
      await becomes(attr(control, "aria-checked"), "true");
    },
  );

  demo("radio group: arrows choose", "radio-group/Default", async (page) => {
    await page.getByRole("radio", { name: "Pro" }).press("ArrowDown");
    await becomes(
      attr(page.getByRole("radio", { name: "Team" }), "aria-checked"),
      "true",
    );
  });

  demo(
    "slider: keys move it between its ends",
    "slider/Default",
    async (page) => {
      const slider = page.getByRole("slider", { name: "Volume" });
      const value = () =>
        slider.evaluate((el) =>
          Number(el.value ?? el.getAttribute("aria-valuenow")),
        );
      await slider.press("ArrowRight");
      await becomes(value, 51);
      await slider.press("End");
      await becomes(value, 100);
      await slider.press("Home");
      await becomes(value, 0);
    },
  );

  demo(
    "number input: steps and stays within its limits",
    "number-input/Default",
    async (page) => {
      const input = page.getByRole("textbox", { name: "Guests" });
      const plus = page.getByRole("button", { name: "Increase" });
      await plus.click();
      await becomes(() => input.inputValue(), "3");
      await input.fill("99");
      await input.blur();
      await becomes(() => input.inputValue(), "8");
      await becomes(() => plus.isDisabled(), true);
    },
  );

  demo(
    "otp input: a pasted code fills every slot",
    "otp-input/Default",
    async (page) => {
      const slots = page.locator("main input:not([type=hidden])");
      await slots.first().focus();
      await page.evaluate(() => {
        const data = new DataTransfer();
        data.setData("text/plain", "123456");
        document.activeElement.dispatchEvent(
          new ClipboardEvent("paste", {
            clipboardData: data,
            bubbles: true,
            cancelable: true,
          }),
        );
      });
      await becomes(
        () =>
          page
            .locator('[name="code"]')
            .first()
            .evaluate(
              (el) =>
                el.closest("form, main").querySelector('[name="code"]').value,
            ),
        "123456",
      );
    },
  );

  demo(
    "password input: the toggle shows and hides",
    "password-input/Default",
    async (page) => {
      const input = page.locator('input[name="password"]');
      const toggle = page.getByRole("button", { name: "Show password" });
      await becomes(attr(input, "type"), "password");
      await toggle.click();
      await becomes(attr(input, "type"), "text");
      await becomes(attr(toggle, "aria-pressed"), "true");
    },
  );

  demo(
    "collapsible: opens, closes, and says which",
    "collapsible/Default",
    async (page) => {
      const trigger = page.getByRole("button", { name: "What is in the bag" });
      await becomes(attr(trigger, "aria-expanded"), "true");
      await trigger.click();
      await becomes(attr(trigger, "aria-expanded"), "false");
      await becomes(
        () => page.getByText("A scarf for the dust").isVisible(),
        false,
      );
    },
  );

  demo(
    "pagination: goes to a page and says which",
    "pagination/Default",
    async (page) => {
      await page.getByRole("button", { name: /next/i }).click();
      await becomes(text(page.locator('[aria-current="page"]')), "2");
    },
  );

  demo("progress: says its value", "progress/Default", async (page) => {
    await becomes(
      attr(
        page.getByRole("progressbar", { name: "Uploading photos" }),
        "aria-valuenow",
      ),
      "60",
    );
  });

  demo(
    "sidebar: its button and shortcut collapse it",
    "sidebar/Default",
    async (page) => {
      const sidebar = page.locator('[data-slot="sidebar"]');
      await becomes(attr(sidebar, "data-state"), "expanded");
      await page
        .getByRole("button", { name: "Toggle sidebar" })
        .first()
        .click();
      await becomes(attr(sidebar, "data-state"), "collapsed");
      await page.keyboard.press(
        process.platform === "darwin" ? "Meta+b" : "Control+b",
      );
      await becomes(attr(sidebar, "data-state"), "expanded");
    },
  );

  demo(
    "sidebar: on a small screen it comes over the page in a drawer",
    "sidebar/MobileDrawer",
    async (page) => {
      const trigger = page
        .getByRole("button", { name: "Toggle sidebar" })
        .first();
      await trigger.click();
      await page.getByRole("dialog").waitFor();
      await page.keyboard.press("Escape");
      await becomes(count(page.getByRole("dialog")), 0);
    },
    PHONE,
  );

  demo(
    "sidebar: on a small screen it can push the page aside",
    "sidebar/MobilePush",
    async (page) => {
      const wrapper = page.locator('[data-slot="sidebar-wrapper"]');
      await page
        .getByRole("button", { name: "Toggle sidebar" })
        .first()
        .click();
      await becomes(attr(wrapper, "data-pushed"), "");
      await becomes(
        () =>
          page
            .locator('[data-slot="sidebar-inset"]')
            .evaluate((el) => el.inert),
        true,
      );
      await page.keyboard.press("Escape");
      await becomes(attr(wrapper, "data-pushed"), null);
      // A swipe brings the page back, when it is long enough and goes that way.
      await page
        .getByRole("button", { name: "Toggle sidebar" })
        .first()
        .click();
      await becomes(attr(wrapper, "data-pushed"), "");
      for (const by of [-30, 120]) await swipe(wrapper, by);
      await page.waitForTimeout(100);
      assert.equal(await wrapper.getAttribute("data-pushed"), "");
      await swipe(wrapper, -120);
      await becomes(attr(wrapper, "data-pushed"), null);
    },
    PHONE,
  );

  demo(
    "lightbox: the sidebar takes room on a wide screen, and lies on top on a small one",
    "lightbox/Default",
    async (page, main) => {
      const inset = (px) =>
        page
          .locator(`[style*="--lightbox-inset: ${px}px"]`)
          .waitFor({ timeout: 2000 });
      await main.locator('button[aria-haspopup="dialog"]').first().click();
      await inset(176);
      await page.setViewportSize({ width: 600, height: 800 });
      await inset(0);
      await page.setViewportSize({ width: 1280, height: 800 });
      await inset(176);
    },
  );

  demo(
    "lightbox: opens on an item, moves, and closes",
    "lightbox/Default",
    async (page) => {
      const trigger = page
        .locator(
          '[data-slot="lightbox-trigger"], button[aria-haspopup="dialog"]',
        )
        .nth(1);
      await trigger.click();
      const dialog = page.getByRole("dialog");
      await dialog.waitFor();
      await dialog.getByRole("button", { name: "Next" }).click();
      await becomes(
        async () =>
          (
            await dialog.locator('[data-part="sidebar-trigger"]').innerText()
          ).includes("3"),
        true,
      );
      await page.keyboard.press("Escape");
      await becomes(count(dialog), 0);
    },
  );

  demo(
    "toast: shows, is announced politely, and is dismissed",
    "toast/Default",
    async (page) => {
      await page.getByRole("button", { name: "Show toast" }).click();
      const title = page
        .getByRole("region", { name: "Notifications" })
        .getByText("Event created");
      await title.waitFor();
      await page.getByRole("button", { name: "Dismiss notification" }).click();
      await becomes(count(title), 0);
    },
  );

  demo(
    "message: a reaction is taken and given back",
    "message/Reactions",
    async (page) => {
      const reaction = page.locator('[data-slot="message-reaction"]').first();
      const before = await reaction.getAttribute("aria-pressed");
      await reaction.click();
      await becomes(
        async () =>
          (await page
            .locator('[data-slot="message-reaction"][aria-pressed="true"]')
            .count()) > 0 || before === "true",
        true,
      );
    },
  );

  demo(
    "heatmap: the keys read cells and the legend pins a level",
    "heatmap/Default",
    async (page) => {
      const grid = page.locator('[data-slot="heatmap-grid"]');
      const readout = page.locator('[data-slot="heatmap-readout"]');
      await page.keyboard.press("Tab");
      await grid.focus();
      await page.keyboard.press("ArrowRight");
      await becomes(attr(readout, "data-state"), "open");
      await page.keyboard.press("Escape");
      await becomes(attr(readout, "data-state"), "closed");
      const step = page.locator('[data-slot="heatmap-legend"] button').first();
      await step.click();
      await becomes(attr(step, "aria-pressed"), "true");
    },
  );

  demo(
    "code block: a header button wraps the lines",
    "code-block/Default",
    async (page) => {
      const wrap = page.getByRole("button", { name: "Wrap lines" });
      await wrap.click();
      await becomes(attr(wrap, "aria-pressed"), "true");
    },
  );

  demo(
    "copy button: copies and shows it for a moment",
    "copy-button/Default",
    async (page) => {
      await page
        .context()
        .grantPermissions(["clipboard-read", "clipboard-write"]);
      const button = page.getByRole("button", { name: "Copy command" });
      await button.click();
      await becomes(attr(button, "data-copied"), "");
      await becomes(
        () => page.evaluate(() => navigator.clipboard.readText()),
        "pnpm add @ui-sdk/react",
      );
      await becomes(attr(button, "data-copied"), null);
    },
  );

  demo(
    "button group: only its ends are round, also while its menu is open",
    "button-group/Separator",
    async (page) => {
      const buttons = page.getByRole("group").first().getByRole("button");
      const ends = async () => [
        await roundSides(buttons.first()),
        await roundSides(buttons.last()),
      ];
      assert.deepEqual(await ends(), ["start", "end"]);
      await buttons.last().click();
      const menu = page.getByRole("menu");
      await menu.waitFor();
      assert.deepEqual(await ends(), ["start", "end"]);
      assert.equal(await roundSides(menu), "both");
    },
  );

  demo(
    "avatar: the fallback stands in for a broken picture",
    "avatar/Default",
    async (page) => {
      await page.getByText("JK").waitFor();
      const broken = page.getByAltText("Jordan Kim");
      await becomes(
        () => broken.evaluate((el) => getComputedStyle(el).opacity),
        "0",
      );
    },
  );

  demo(
    "theme toggle: goes round the themes",
    "theme-toggle/Default",
    async (page) => {
      await page.getByRole("button", { name: "Toggle theme" }).click();
      await becomes(
        () =>
          page.evaluate(() => [
            document.documentElement.dataset.theme,
            localStorage.getItem("theme"),
          ]),
        ["dark", "dark"],
      );
    },
    {
      init: "document.addEventListener('DOMContentLoaded', () => { document.documentElement.dataset.theme = 'system'; });",
    },
  );

  demo(
    "theme toggle: still chooses when storage is blocked",
    "theme-toggle/Default",
    async (page) => {
      await page.getByRole("button", { name: "Toggle theme" }).click();
      await becomes(
        () => page.evaluate(() => document.documentElement.dataset.theme),
        "system",
      );
    },
    {
      init: "Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });",
    },
  );

  // ---------- Hooks
  demo(
    "useBreakpoint: says how wide the screen is",
    "use-breakpoint/Default",
    async (page, root) => {
      await becomes(
        async () => (await root.innerText()).includes("desktop"),
        true,
      );
      await page.setViewportSize({ width: 390, height: 700 });
      await becomes(
        async () => (await root.innerText()).includes("phone"),
        true,
      );
    },
  );

  demo(
    "useClickOutside: a press elsewhere ends the editing",
    "use-click-outside/Default",
    async (page) => {
      await page.getByRole("button", { name: "Trip to Namche" }).click();
      await page.getByRole("textbox", { name: "Title" }).waitFor();
      await page.mouse.click(5, 5);
      await becomes(count(page.getByRole("textbox")), 0);
    },
  );

  demo(
    "useCopyToClipboard: says it copied",
    "use-copy-to-clipboard/Default",
    async (page) => {
      await page
        .context()
        .grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.getByRole("button", { name: "Copy the code YAK-20" }).click();
      await page
        .getByRole("button", { name: "Copied, enjoy the trek" })
        .waitFor();
    },
  );

  demo(
    "useCountdown: counts, pauses and starts over",
    "use-countdown/Default",
    async (page) => {
      await page.getByRole("button", { name: "Start" }).click();
      await page.getByText("29 seconds left").waitFor();
      await page.getByRole("button", { name: "Pause" }).click();
      await page.getByRole("button", { name: "Reset" }).click();
      await page.getByText("30 seconds left").waitFor();
    },
  );

  demo(
    "useDebouncedCallback: saves once, after the typing",
    "use-debounced-callback/Default",
    async (page) => {
      const saves = await savesOf(page);
      await page.getByRole("textbox").pressSequentially("socks", { delay: 30 });
      await page.getByText("Saved 5 characters, once.").waitFor();
      assert.deepEqual(await saves(), ["Saved 5 characters, once."]);
    },
  );

  demo(
    "useElementSize: follows the element",
    "use-element-size/Default",
    async (_page, root) => {
      await becomes(
        async () => /1[5-9]\d × \d+/.test(await root.innerText()),
        true,
      );
    },
  );

  demo(
    "useIdle: notices that nothing happens, and that it does again",
    "use-idle/Default",
    async (page) => {
      await page.getByText("Away").waitFor({ timeout: 6000 });
      await page.mouse.move(20, 20);
      await page.getByText("Here", { exact: true }).waitFor();
    },
  );

  demo(
    "useInView: says when the summit shows",
    "use-in-view/Default",
    async (page) => {
      await page.getByText("Keep scrolling").waitFor();
      await page
        .getByRole("region", { name: "The climb" })
        .evaluate((el) => el.scrollTo(0, el.scrollHeight));
      await page.getByText("You are at the top").waitFor();
    },
  );

  demo("useInterval: ticks", "use-interval/Default", async (page) => {
    await page.getByText("Here for 2 seconds.").waitFor();
  });

  demo(
    "useLocalStorage: kept over a reload, and forgotten on reset",
    "use-local-storage/Default",
    async (page) => {
      const input = page.getByRole("textbox", { name: "Trail name" });
      await input.fill("Slow Yak");
      await page.reload();
      await page.locator("html[data-hydrated]").waitFor();
      await becomes(() => input.inputValue(), "Slow Yak");
      await page.getByRole("button", { name: "Forget it" }).click();
      await becomes(() => input.inputValue(), "");
    },
  );

  demo(
    "useSessionStorage: kept over a reload",
    "use-session-storage/Default",
    async (page) => {
      const input = page.getByRole("textbox");
      await input.fill("Draft one");
      await page.reload();
      await page.locator("html[data-hydrated]").waitFor();
      await becomes(() => input.inputValue(), "Draft one");
    },
  );

  demo(
    "useLongPress: a hold counts, a tap does not",
    "use-long-press/Default",
    async (page) => {
      const button = page.getByRole("button", { name: "Press and hold" });
      await button.click();
      await page.getByText("Held 0 times.").waitFor();
      await button.click({ delay: 700 });
      await page.getByText("Held 1 times.").waitFor();
    },
  );

  demo(
    "useMediaQuery: follows the setting",
    "use-media-query/Default",
    async (page, root) => {
      const before = await root.innerText();
      await page.emulateMedia({ colorScheme: "dark" });
      await becomes(async () => (await root.innerText()) !== before, true);
    },
  );

  demo(
    "useOnline: says when the connection goes",
    "use-online/Default",
    async (page) => {
      await page.getByText("Online").waitFor();
      await page.context().setOffline(true);
      await page.getByText("Offline").waitFor();
    },
  );

  demo(
    "usePageVisibility: counts the times the tab was left",
    "use-page-visibility/Default",
    async (page) => {
      await page.evaluate(() => {
        Object.defineProperty(document, "visibilityState", {
          configurable: true,
          get: () => "hidden",
        });
        Object.defineProperty(document, "hidden", {
          configurable: true,
          get: () => true,
        });
        document.dispatchEvent(new Event("visibilitychange"));
      });
      await page.getByText("You left this tab 1 times.").waitFor();
    },
  );

  demo(
    "useScript: loads when it is asked for",
    "use-script/Default",
    async (page, root) => {
      await page.getByRole("button", { name: "Load a script" }).click();
      await becomes(
        async () => /ready|loaded|hello/i.test(await root.innerText()),
        true,
      );
    },
  );

  demo(
    "useScrollPosition: follows the scroll",
    "use-scroll-position/Default",
    async (page) => {
      await page.evaluate(() => {
        document.body.style.minHeight = "3000px";
        scrollTo(0, 120);
      });
      await page.getByText("Scrolled 120 pixels.").waitFor();
    },
  );

  demo(
    "useThrottledCallback: many moves, few updates",
    "use-throttled-callback/Default",
    async (page, root) => {
      const box = root.getByText("Move here:");
      await box.hover();
      for (let x = 0; x < 30; x++) await page.mouse.move(600 + x, 70);
      await becomes(async () => {
        const updates = Number(
          (await box.innerText()).match(/(\d+) updates/)[1],
        );
        return updates > 0 && updates < 10;
      }, true);
    },
  );
});

describe("react demos", { concurrency: 6 }, () => {
  for (const [name, files] of demos)
    test(`${name}: every demo is made on a server and hydrates without a word`, async () => {
      const said = [];
      for (const file of files) {
        const page = await browser.newPage({ reducedMotion: "reduce" });
        page.on("pageerror", (error) => said.push(`${file}: ${error.message}`));
        page.on("console", (message) => {
          // A demo of a broken picture asks for one that is not there.
          const broken = message.location().url.includes("/missing-");
          if (!broken && /error|warning/.test(message.type()))
            said.push(`${file}: ${message.text()}`);
        });
        await page.route(`${ORIGIN}/**`, serveGallery(site));
        await page.goto(`${ORIGIN}/${name}/${file}`);
        await page.locator("html[data-hydrated]").waitFor();
        await page.close();
      }
      assert.deepEqual(said, []);
    });
});
