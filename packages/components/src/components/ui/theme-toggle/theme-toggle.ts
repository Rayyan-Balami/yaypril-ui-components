import {
  announce,
  createLocalStorage,
  createPreference,
  definePrimitive,
} from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

type Theme = "system" | "dark" | "light";
// ThemeToggleScript.astro puts it there.
const { defaultTheme = "system" } = document.documentElement.dataset;

/** The person's choice, kept between visits and shared by every toggle on the page. */
const theme = createPreference({
  // In the order a click goes through them.
  values: ["system", "dark", "light"],
  defaultValue: defaultTheme as Theme,
  attribute: "data-theme",
  // ThemeToggleScript.astro reads the same key.
  storage: createLocalStorage("theme"),
});

// ThemeToggleScript applies it: the dark rule is written there and nowhere else.
theme.subscribe(() => dispatchEvent(new Event("theme-change")));

/** A button that goes from one theme to the next with every click. */
const themeToggle = definePrimitive({
  name: "theme-toggle",
  state: () => ({}),
  api: () => ({
    setTheme: (value: Theme) => theme.set(value),
    cycle() {
      const { values } = theme;
      const next =
        values[(values.indexOf(theme.get().value) + 1) % values.length];
      theme.set(next);
      // The name of the button stays the same, and system can look like the one before it.
      announce(`Theme: ${next}`);
    },
  }),
  agent: { actions: ["setTheme", "cycle"] },
  slots: (slot) => ({
    root: slot({
      // The root has no box of its own: the click comes from the button inside.
      on: { click: (_event, { api }) => api.cycle() },
    }),
  }),
});

createParts(themeToggle, {
  root: { tag: "yp-theme-toggle", api: ["setTheme", "cycle"] },
});
