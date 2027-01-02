# UI kit conventions

Every component in `packages/components/src/components/ui` follows these rules, so that each one reads, installs and behaves like the others. When a component needs an exception, its code says why in a comment.

`pnpm check` enforces every rule a script can test (`scripts/check-conventions.mjs`): file names, UI-SDK imports, the name of each custom primitive, prop docs, `{...rest}` order, `-trigger` button parts, icon use, `variants.ts` exports, styling written twice, import paths, doc comments on exports, and `<style>` scoping. The rest is for review.

## One way only

The kit is still changing fast and each user owns their copy, so nothing is kept for old code. When a name or an API changes, change it everywhere in the same edit: no aliases, no deprecated props, no compatibility shims.

## UI-SDK first

1. Use `@ui-sdk/web` for every component the kit ships that UI-SDK already has: Button, Dialog, Select, and the rest of that set. Import the matching `@ui-sdk/web/<name>` entry so the custom elements register in the browser.
2. `@ui-sdk/core` is the peer package. It holds the behaviours those elements run, `layer.css`, and the primitives (`definePrimitive`, `createParts`) for a component UI-SDK does not ship yet.
3. A component UI-SDK does not ship (Heatmap, Lightbox, Image, BrowserFrame, QrCode, Barcode, Message, Sidebar, EmojiPicker, Kbd, Card, Badge, Alert, Table, Skeleton, Spinner, Empty, ButtonGroup, Breadcrumb, CodeBlock, CopyButton, ThemeToggle) is still a UI-SDK primitive of its own.
4. Style the native control or the UI-SDK part. Put classes on the inner `button` or `input` when the part wraps one.
5. Compose the exact parts in the UI-SDK docs. Field is `Field`, `FieldLabel`, the control, `FieldDescription` and `FieldError`. Related fields go in `FieldSet`, `FieldLegend`, and `FieldGroup`. Checkbox, Switch and Radio are the control only; wrap them in a label at the call site. Group labels are their own parts: `SelectGroupLabel`, `ComboboxGroupLabel`, `MenuGroupLabel`.
6. Put each UI-SDK part at the call site: `DialogBackdrop` beside `DialogContent`, `SelectValue` inside `SelectTrigger`, `SelectList` inside `SelectContent`, `AccordionHeader` around `AccordionTrigger`, `TabsTab` and `TabsPanel`, `TooltipTrigger` and `TooltipContent`. `DatePickerContent` holds a `CalendarBody`, so Calendar and DatePicker are one calendar. A trigger wraps a native `button` or link, including `TooltipTrigger`. `Toaster` keeps the region template baked in.
7. There are no Astro islands. Behaviour comes from custom elements.

## Files

```
packages/components/src/components/ui/<name>/
  <Name>.astro           the root component
  <Name><Part>.astro     one file per part: SelectTrigger, SelectItem, …
  <name>.ts              the primitive of a custom component, or a re-export of a UI-SDK helper such as toast
  primitive.ts           the primitive, when the React version runs the same one (Lightbox); <name>.ts then only makes its elements
  variants.ts            styling only (see Styling), shared by the Astro and the React version
  index.tsx              the React version: every part in one file, as named exports
  <topic>.ts             any other shared code, named for what it holds: heatmap/scale.ts
```

The kit is not installed as a package: the `yaypril` command copies a folder into the user's `src/`, so `@/components/ui/…` is the path both here and there.

- The registry reads what a component depends on from its imports, so there is no list to keep. Theme tokens and utilities ship with `theme`, which every component depends on.
- Imports inside the component's own folder are relative (`./select`). Everything else uses the alias (`@/components/ui/button/Button.astro`, `@/lib/ui/utils`).
- `src/lib/ui` holds what several components share: `utils` (`cn`, `uid`, what labels, fields and triggers have in common), `popup` (the look of popups and their rows) and `control` (where a checkbox, radio or switch sits in a label, and the room around it that can be pressed). A helper that one component needs stays in that component.
- A UI-SDK part writes only the attributes it renames or changes (`default-value={defaultValue}`, `disabled={disabled || undefined}`) and then spreads `{...rest}`, which carries the others: never `debug={debug}`. A boolean the SDK turns on by default is written as `"false"` when off: `loop={loop === false ? "false" : loop}`.
- A hook is a small helper that every project would write again, named `use…`. The Astro version, for scripts, is in `src/hooks/ui`: it takes what to run on a change, and gives what is so now and a `stop`. The React version, a real hook, is in `src/hooks/react`, and takes what the two share from the Astro one: `watch…`, which listens and gives what stops it, or a plain function such as `debounce`. Neither needs a package. A component uses a hook where there is one, and there is none for what UI SDK has, such as `useShortcut`.
- A UI-SDK component imports `@ui-sdk/web/<name>` from the root component's `<script>`. Closed popups keep `hidden` until the elements upgrade.

## Props

```astro
---
import type { HTMLAttributes } from "astro/types";

type Props = Omit<HTMLAttributes<"div">, "role"> & {
	/** One line: what it does, and its default when that is not obvious. */
	defaultOpen?: boolean;
};
const { defaultOpen = false, class: className, ...rest } = Astro.props;
---
```

- **Native attributes pass through.** `Props` starts from the native attributes of one element: `HTMLAttributes<"tag">`, or `ComponentProps<typeof Button>` when the root is another component. `...rest` goes on that element. `Omit` the native attributes the component defines differently.
- **The component's own attributes win.** On a native element write `{...rest}` last: Astro prints a duplicate attribute and the browser keeps the first one. On a component root write `{...rest}` first: props are an object and the later key wins.
- **`class` goes on the outermost element.** For a form control, every other attribute goes on the native control.
- **Every prop has a one-line doc comment.** It shows in the editor when someone uses the component.
- **Defaults live only in the destructuring.** Scripts never repeat them (see Data attributes).
- **Names:**
  - Starting state uses the UI-SDK name: `defaultValue`, `defaultChecked`, `defaultOpen`, `defaultPressed`. Live state stays `value`, `checked`, `open`, `pressed`. Astro camelCase props become the SDK kebab-case attributes (`default-value`, `read-only`, `side-offset`).
  - Pass every other SDK attribute through. Do not rename `readOnly`, `sideOffset`, `closeDelay` or `closeOnOutsidePress`.
  - A part outside its root takes `for`. Put `for` on the `ui-*` element. `asChild` writes the SDK `as-child` attribute.
  - Group headings are their own parts: `MenuGroupLabel`, `SelectGroupLabel`, `ComboboxGroupLabel`. A form control is named by `FieldLabel`. `aria-label` is the name a screen reader uses when there is no visible text.
  - Booleans are positive and off by default where possible: `disabled`, `required`, `multiple`.
  - `size` uses `xs | sm | default | lg`, `variant` uses `default | secondary | ghost | outline | destructive | …` as each component supports.
  - A name comes from UI-SDK first and shadcn second: `AccordionPanel` and `DialogBackdrop`, as in UI-SDK, and `Message`, `Card` and `variant="ghost"`, as in shadcn. Only what neither has gets a name of our own.
  - Floating panels take `side`, `align` and `sideOffset` on the content part, matching UI-SDK.

## DOM contract

The markup is the interface between a component, UI-SDK, and anyone styling it.

| Attribute                                                        | Meaning                                                                                                                            | Example                       |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `ui-<name>`                                                      | A UI-SDK custom element. The kebab-case name of the component or part.                                                             | `ui-select`, `ui-select-item` |
| `data-slot="<name>"`, `"<name>-<part>"`                          | UI-SDK's own marker for a root and its parts. Custom components write it in the markup too, so it is there before the script runs. | `data-slot="card-title"`      |
| `data-variant`, `data-size`, `data-align`, `data-orientation`    | The props of the same name, on the element with `data-slot`, so a parent or your own CSS can react to them.                        | `data-variant="ghost"`        |
| `data-part="<part>"`                                             | Only on a UI-SDK component used inside a custom one, whose `data-slot` is already taken.                                           | `trigger`, `content`, `item`  |
| `data-open`, `data-checked`, `data-highlighted`, `data-selected` | State UI-SDK writes. Style with `data-open:`, `data-checked:`, and the rest.                                                       |                               |
| `--anchor-width`, `--available-height`                           | Popup size hooks from UI-SDK.                                                                                                      |                               |

Where an `yp-` element wraps a native one (`<kbd>`, `<img>`, `<table>`, a list, a link or a paragraph), `class` and the other attributes go on the native element.

Triggers and closes wrap a native `<button>` or link. Standalone Button wraps `ui-button`. Accordion open state starts as `defaultValue`. Avatar takes a direct child `img`. Menus divide groups with `MenuSeparator`. Selects and comboboxes put items in `SelectList` and `ComboboxList`. `TabsList` is `ui-tabs-list`; compose `TabsIndicator` inside it.

## Scripts

A part that only has looks is plain HTML with a `data-slot`, the same element as in React, and sends no script: Card, Badge, `DialogHeader`. A part that does something is a UI-SDK primitive: `<name>.ts` calls `definePrimitive` and `createParts`, and the component's `<script>` imports it, `import "./<name>"`. There is no wrapper of our own around either.

```ts
const copyButton = definePrimitive({
  name: "copy-button",
  state: () => ({ copied: false }),
  api: ({ store }) => ({ copy: () => store.set({ copied: true }) }),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ "data-copied": state.copied ? "" : undefined }),
      press: ({ api }) => api.copy(),
    }),
  }),
});

createParts(copyButton, { root: "yp-copy-button" });
```

- `name` is the folder's name. It prefixes each part's `data-slot` (`code-block-content`), and the tags are `yp-<name>` and `yp-<name>-<part>`. Write the `data-slot` in the markup too, so the part is styled before the script runs.
- A slot is there because it does something, or because the script reaches for it. A part that needs a native element (`p`, `ol`, `a`, `img`) wraps it: `{ tag, target: wrappedChild("p"), display: "contents" }`. A part that wraps a `<Button>` uses `target: wrappedButton`, which reaches past `<ui-button>` to the button itself. Table rows and cells stay native: the HTML parser allows no other element inside a table.
- What a component knows is `state`; what it does is `api`. A slot turns state into attributes (`attrs`) and input into calls (`press`, `on`). Never set an attribute or add a click listener by hand where a slot can.
- What comes from markup is an `option`, or a part's `prop`. A change people should hear about goes through `createChange`, which fires `<key>change` and lets it be cancelled.
- `bind` is for what only an element can do (measuring, observers, focus, motion) and returns its cleanup. Several listeners share the `signal` of one `AbortController`. When there is much of it, it goes in a file of its own, as `lightbox/stage.ts`.
- A slot that changes often on many parts takes `selects`, so a change reaches only the parts it concerns.
- Reach for the core's helpers first: `announce`, `isRTL`, `elements`, `createPreference`, `createLocalStorage`.
- Durations live in CSS only. To wait for an exit, wait on `el.getAnimations()`; never a timer of your own.
- Script state that styles depend on is a presence attribute (`data-closing`), not a class.
- Behaviour a UI-SDK component needs from us (the combobox's anchor and label, the date picker's trigger text) is a primitive too: a hidden `yp-` element placed last inside it, whose `bind` wires `el.parentElement` and returns the cleanup.
- Methods listed in `createParts`' `api` are on `element.api`: `document.querySelector("yp-lightbox").api.next()`.

## Styling

- Every component carries its whole look in its own Tailwind classes, as in shadcn/ui. `@ui-sdk/core/layer.css` is imported before Tailwind, and the SDK's `web.css` is not used: it styles by `data-slot`, so in a shadcn/ui project it would also restyle their components.
- Tailwind classes in the markup. A `<style>` block only when the CSS needs maths that would be unreadable as classes. Scope it with `:where([data-slot="<name>"])` so it adds no specificity.
- Every icon is `<Icon name="…">` from `@/components/ui/icon/Icon.astro`. No inline `<svg>`, no shapes drawn with CSS, no text symbols (✓, ×). `QrCode` and `Barcode` are the exception: their `<svg>` draws a value, not an icon. A new icon is added to `icon/registry.ts` (Remix Icon: `-line` style, `-fill` for `dot` and `github`, or where it has none that fits, or its file is far too long to repeat in every button as `spinner`'s was, a component in `icon/svg` built on `Svg`) under a name of our own, and used by that name. `icon/index.tsx` gives React the same drawing from `@remixicon/react` under the same name. Swapping the drawing behind a name never touches a component. Size and colour come from classes. What holds an icon sizes it with `[&_svg:not([class*='size-'])]:size-4`, as shadcn does, so an icon with a size of its own keeps it. Alone it is 1rem.
- Popups, dialogs and their backdrops take their surface from `popup.ts` (`popupClass`, `dialogPanelClass`, `backdropClass`). Corners are those of shadcn/ui as its docs show it (the Nova style), class for class: `rounded-lg` for buttons, fields and popups (the `xs` size is a step less, as theirs of that height is), `rounded-md` for the rows in a list, `rounded-xl` for Card, Dialog and Drawer, and `rounded-4xl` for a Badge. Two things differ: `--radius` is `0.8rem`, a little more than theirs, and every box on the page is `rounded-xl` like Card (Alert, CodeBlock, BrowserFrame). Corners are plain round ones: smoother corners are a snippet in `theming.mdx`, for users who want them, and `no-squircle` keeps an element out of it.
- A panel that opens in the page uses `animate-panel-open` and `animate-panel-close`, which start on the same frame, so one closing as another opens does not move what is below. Both are `motion-safe:`, and read `--panel-height`, set to the height the SDK measures: at rest it is `auto`, so nothing plays as the page loads. Other motion is Tailwind's: `transition-*` alone is 150ms, and only what needs longer says so (`duration-300`). It honours `prefers-reduced-motion` in CSS.
- Text is `text-sm`. Sizes, icon sizes and spacing we choose ourselves are those of shadcn/ui, whose UI SDK version (`registry/bases/ui-sdk` in its repository) is the one to compare with. Use the scale, not a size in pixels.
- State looks the same everywhere. Off is `opacity-40` with `cursor-not-allowed`. Focus by keyboard is a stronger border on what has one (`focus-visible:border-border-strong`: buttons, fields, tabs), and otherwise `outline-ring focus-visible:outline-2`, with an offset where there is room. Never with `outline-none`, which hides that outline too. The sidebar has the ring of shadcn/ui, in its own colour. Chosen is `bg-primary`.
- A field has 16px text on a touch screen (`pointer-coarse:text-base`), or an iPhone zooms in on it.
- `bg-muted` is for quiet surfaces: a code block, the bar of tabs, a key. What answers the pointer or shows a state is `bg-accent`, and a track or placeholder is `bg-secondary`, as both must be seen on any surface.
- The theme has every token of shadcn/ui under the same name, and few of its own, which come last under a comment. What one component needs is a variable of that component with a default: `var(--heatmap,var(--foreground))`.
- `variants.ts` holds styling only. Styling that the Astro and the React version both use is written there once, so the two cannot drift apart:
  - `<name>Variants(options)`: builds classes from options.
  - `<name>Class`: a fixed class string, or a map of them keyed by size or variant.
  - Types: `<Name>Size`, `<Name>Variant`, `<Name>Align`, `<Name>Orientation`.
  - Shared list styling for every popover-based component lives in `lib/ui/popup.ts`.

## React

`index.tsx` holds the React version of a component. It looks and behaves like the Astro one.

- `pnpm registry` writes the shared styling it uses into it, from the files beside a component, such as `variants.ts`, and from `lib/ui`, and only that. The result is the one file React users get, `registry/react/<name>.json`. There `class` in `variants.ts` becomes `className`. `pnpm check` checks the types of the joined files, as a user would get them.
- Behaviour comes from `@ui-sdk/react`, and follows it where React does things its own way: `onClick` returns the promise to wait for, and `render` makes a button a link.
- A part of the SDK that needs nothing from us is exported as it is. One we style takes the props of the SDK's part with `className` narrowed to a string (`ComponentProps<typeof AccordionPanelPrimitive> & { className?: string }`), because `cn` drops a function without a word. The SDK's `AccordionPanelProps` has its options only, not `id` or `onClick`. Styles follow state through the `data-*` attributes.
- A part with no behaviour is a plain element typed `ComponentProps<"div">`, with the same `data-slot` as in Astro and no primitive.
- `{...props}` goes last on a plain element and first on a component, as `{...rest}` does in Astro.
- Icons are `<Icon name="…">` from `@/components/ui/icon`.
- A file starts with `"use client"` only when it needs it: it uses a hook, it passes a function to a part of the SDK, as Calendar does, or it gives a part another component of the kit to `render`, as DrawerTrigger does with Button. A server page cannot do the first two, and in the third what is in the part would be lost.
- Every part of the Astro version is in `index.tsx`, under the same name.
- Everything is where a shadcn/ui project has it: `components/ui/<name>.tsx`, `lib/utils.ts` and `hooks/<name>.ts`.
- What is not as in shadcn/ui is there because UI SDK does it so or because it is better, and stays small. Another name, or what would surprise someone who knows shadcn/ui, is in `apps/www/src/content/docs/shadcn-ui.mdx`. The rest is on the component's own page. The part `yaypril init` adds to `AGENTS.md` links to that page and repeats only what matters in every file.
- A user gets files that belong to their framework only. A React file does not mention Astro, `yp-*` or `@ui-sdk/web`, an Astro file has no React in it, and neither names a file the user does not get. What only the docs site draws, such as the logos of frameworks, lives in `apps/www`.

## Comments

- `/** … */` on every export and every prop: what it is, in one line.
- `//` inside code explains why, never what.
- In markup, comments are `{/* … */}`, which Astro drops. `<!-- … -->` is shipped to every page that uses the component, so it is never used (Biome suppressions included).
- No en or em dashes, in comments or text. Use a comma, a colon or a new sentence.
- An exception to these rules carries a comment that says what it works around.

## Docs

- Every hook has a page at `apps/www/src/content/docs/hooks/<name>.mdx`, as `use-in-view.mdx`. Every component folder has a page at `apps/www/src/content/docs/components/<name>.mdx`, with its examples in `apps/www/src/demos/<name>/`. `pnpm check` fails when a page or a demo is missing.
- A page follows the order of `button.mdx`. A section with nothing to say is left out.
- In the docs, `**words**` at the start of a list item are in the colour of a title, not bold, to find the item by. Nothing else is marked.
- A demo named `Mobile<…>` is shown in a frame as narrow as a phone.
- A demo imports with `@/`, as a user's project does, and its script finds it by a `data-demo` attribute. Each has a React version beside it, `<Name>.tsx`, whose code the docs show.
- The header holds the framework. What only some frameworks see is wrapped in `<For framework="react">` or `<For not="react">`, and `<ClassName />` writes `class` or `className`. Every component page has a `## Usage` for Astro and one for React.
- The browser tests run against these pages, so a first demo that a test names keeps what the test reads.
