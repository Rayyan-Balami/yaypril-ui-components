import css from "../../../../packages/components/src/styles/theme.css?raw";

/** The whole theme file, as `init` copies it. */
export const themeFile = css;

/** What each colour is for. One with a `-foreground` partner has it for the text on top. */
const USES: Record<string, string> = {
  background: "The page, and its text.",
  card: "Cards.",
  popover: "What opens over the page: menus, popovers and dialogs.",
  primary: "The main button, and what is switched on.",
  secondary: "Quieter buttons, and tracks and placeholders.",
  muted: "Quiet surfaces, such as a code block. Its text is for descriptions.",
  accent: "A row or button under the pointer, or a selected one.",
  destructive: "Deleting, and errors.",
  border: "Every border and line.",
  input: "The border of a field.",
  ring: "The outline of what has focus.",
  sidebar: "The sidebar.",
  "sidebar-primary": "A strong item in the sidebar, such as a logo.",
  "sidebar-accent": "A sidebar row under the pointer, or the current page.",
  "sidebar-border": "Borders in the sidebar.",
  "sidebar-ring": "The outline of what has focus in the sidebar.",
  "chart-1": "Charts you make, with chart-2 to chart-5.",
  brand: "Your brand colour: the brand button and message.",
  "secondary-strong": "A secondary button under the pointer.",
  "border-hover": "The border of a field under the pointer.",
  "border-strong": "The border of a field in use, and lines that must be seen.",
};

const inTheme = new Set(
  [...css.matchAll(/--color-([\w-]+):/g)].map(([, name]) => name),
);

/** Every colour of the theme, in the order above. */
export const colours = Object.entries(USES).map(([name, use]) => {
  const text = name === "background" ? "foreground" : `${name}-foreground`;
  return { name, text: inTheme.has(text) ? text : undefined, use };
});

// The page must list what the theme has: no more, and no less.
const listed = new Set(
  colours.flatMap(({ name, text }) => (text ? [name, text] : [name])),
);
const wrong = [
  ...[...inTheme].filter((n) => !listed.has(n) && !/^chart-[2-5]$/.test(n)),
  ...[...listed].filter((n) => !inTheme.has(n)),
];
if (wrong.length)
  throw new Error(`lib/theme.ts and theme.css differ: ${wrong.join(", ")}`);
