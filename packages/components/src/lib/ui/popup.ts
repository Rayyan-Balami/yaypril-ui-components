import { cn } from "@/lib/ui/utils";

/** The side of its trigger a popup opens on. "start" and "end" follow the text direction. */
export type PopupSide =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "start"
  | "end"
  | "inline-start"
  | "inline-end";

/** Vertical stack for grouped list rows (combobox list, select groups). */
export const listStackClass = "flex flex-col gap-px";

/** Shared size for Select and Combobox lists. The popup has no padding; the list inside pads. Width follows the trigger, then the options. */
const listPanelClass =
  "max-h-[min(var(--available-height),20rem)] w-auto min-w-(--anchor-width) gap-px p-0";

/** Inner scroller for a list panel. The panel keeps the border; this carries the fade. */
export const listScrollerClass =
  "scroll-fade-y scrollbar-thin flex min-h-0 flex-1 flex-col gap-px overflow-y-auto overscroll-contain p-1.5";

/** A rule across a list popup, edge to edge: -mx matches the list's padding. It never shrinks. */
export const listSeparatorClass = "-mx-1.5 my-1.5 h-px shrink-0 bg-border";

/** Row style: "destructive" for actions such as delete. */
export type ListItemVariant = "default" | "destructive";

// The fill shows where the keyboard is, so there is no ring on top of it.
const listItemBase =
  "flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1 outline-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40";

const listItemVariant: Record<ListItemVariant, string> = {
  default: "",
  destructive:
    "bg-destructive/10 text-destructive data-highlighted:bg-destructive/20 data-highlighted:text-destructive",
};

/**
 * A row with `asChild`: gives the first tag in it, such as a link, the classes of the row. Its own
 * come after and win. The element around it draws nothing.
 */
export function rowAsChild(content: string, row: string) {
  // As Astro writes them in the HTML.
  const escaped = row.replaceAll("&", "&amp;").replaceAll('"', "&#34;");
  return content.replace(
    /<([a-z][^\s/>]*)((?:"[^"]*"|[^">])*)>/i,
    (_, name, attributes) => {
      const [own, classes] = attributes.match(/\sclass="([^"]*)"/) ?? [""];
      return `<${name} class="${cn(escaped, "no-underline", classes)}"${attributes.replace(own, "")}>`;
    },
  );
}

/** Shared row chrome for Select, Combobox, Menu and Command items. */
export function listItemVariants(
  opts: { variant?: ListItemVariant; class?: string | null } = {},
) {
  const { variant = "default" } = opts;
  return cn(listItemBase, listItemVariant[variant], opts.class);
}

/** What matched a search is bold, not the browser's yellow. */
export const matchClass =
  "[&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-inherit";

/** What holds the icon of a row, a tab or a value. */
export const itemIconClass = "inline-flex shrink-0 items-center justify-center";

/** What holds the check of a row, at its end. */
export const itemIndicatorClass =
  "ms-auto flex shrink-0 data-unchecked:invisible";

/** A row's text. */
export const listItemTextClass = `min-w-0 flex-1 truncate ${matchClass}`;

/** Shared label chrome for list groups. */
export const listGroupLabelClass =
  "px-2 py-1.5 text-xs font-medium text-muted-foreground select-none";

/** Names a Select or a Combobox, and focuses it when pressed. */
export const listLabelClass =
  "cursor-pointer text-sm font-medium text-foreground";

/** An option of a Select or a Combobox: its text, and the check at the end. */
export const listOptionClass = "justify-between gap-3";

/** The search row at the top of a list. */
export const listSearchClass =
  "flex w-full min-w-0 shrink-0 border-b border-border";

/** The field in it. Its height and padding are those of any field. An iPhone zooms in on smaller text. */
export const listSearchInputClass =
  "w-full border-0 bg-transparent text-foreground outline-none placeholder:text-muted-foreground pointer-coarse:text-base disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:text-destructive user-invalid:text-destructive";

/** What a list says when nothing matches. */
export const listEmptyClass =
  "hidden px-2.5 py-6 text-center text-sm text-muted-foreground data-empty:block";

/**
 * The line that says what a list is doing: a spinner while it loads, then its own text. With no
 * text (`alone`) it is there only while loading, so it leaves no gap above the rows.
 */
export function listStatusVariants(opts: {
  alone: boolean;
  class?: string | null;
}) {
  return cn(
    "flex min-h-8 items-center px-3.5 text-xs text-muted-foreground",
    opts.alone && "justify-center pt-3 not-data-loading:hidden",
    opts.class,
  );
}

/** In a status line, the spinner: there only while it loads. */
export const listStatusSpinnerClass = "[:not([data-loading])>&]:hidden";

/** In a status line, the text: there once it has loaded. */
export const listStatusTextClass = "[[data-loading]>&]:hidden";

/** From the bottom edge of a small screen: as wide as a drawer, in the middle. */
const sheetClass =
  "data-[presentation=sheet]:mx-auto data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-lg data-[presentation=sheet]:rounded-t-xl data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-b-0";

/** Every popup: white surface, soft shadow, and it grows out of its trigger as it fades. */
export const popupClass = [
  "border border-border bg-popover text-start text-sm/normal text-popover-foreground shadow-popup outline-none",
  sheetClass,
  // Its colour goes on under it, so a pull up shows no gap.
  "data-[presentation=sheet]:shadow-[0_1.5rem_0_var(--popover),0_3rem_0_var(--popover),0_4.5rem_0_var(--popover),0_6rem_0_var(--popover),var(--popup-shadow)]",
  "data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:scale-96 data-ending-style:opacity-0",
  "transition-[opacity,scale] motion-reduce:transition-none",
].join(" ");

/** The panel of a dialog: in the middle of the screen, and it scrolls when it is taller. */
export const dialogPanelClass = [
  "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[min(28rem,calc(100%-2rem))] flex-col gap-4 overflow-y-auto overscroll-contain rounded-xl border border-border bg-background p-6 text-sm/normal text-foreground wrap-break-word shadow-(--popup-shadow) outline-none",
  "origin-(--transform-origin) data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:scale-96 data-ending-style:opacity-0",
  "transition-[opacity,scale] motion-reduce:transition-none",
  sheetClass,
  "data-[presentation=sheet]:inset-auto data-[presentation=sheet]:my-0 data-[presentation=sheet]:shadow-[0_1.5rem_0_var(--background),0_3rem_0_var(--background),0_4.5rem_0_var(--background),0_6rem_0_var(--background),var(--popup-shadow)]",
].join(" ");

/** The dim layer under a dialog or a drawer. */
export const backdropClass = "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs";

/** That layer under a dialog, which fades. A drawer moves its own. */
export const dialogBackdropClass = cn(
  backdropClass,
  "data-starting-style:opacity-0 data-ending-style:opacity-0",
  "transition-opacity motion-reduce:transition-none",
);

/** The keys that do the same as the button or row they stand in. */
export const popupShortcutClass =
  "text-xs tracking-widest text-muted-foreground";

/**
 * Diamond that points a popup at its trigger. UI-SDK places it along the edge; this puts it on the
 * edge that faces the trigger, with a border on the two sides that show.
 */
export const popupArrowClass = [
  "absolute size-2 rotate-45 border-border bg-popover",
  "data-[side=bottom]:-top-[4.5px] data-[side=bottom]:border-t data-[side=bottom]:border-l",
  "data-[side=top]:-bottom-[4.5px] data-[side=top]:border-r data-[side=top]:border-b",
  "data-[side=left]:-right-[4.5px] data-[side=left]:border-t data-[side=left]:border-r",
  "data-[side=right]:-left-[4.5px] data-[side=right]:border-b data-[side=right]:border-l",
].join(" ");

/** The popup of a list or a menu. With an arrow it cannot cut off what sticks out. */
export const listPopupClass = cn(
  "z-50 flex origin-(--transform-origin) rounded-lg flex-col overflow-hidden has-[>[data-slot$=-arrow]]:overflow-visible",
  popupClass,
  listPanelClass,
);

/** Attributes that stop password managers offering to fill a field that holds no credential. */
export const passwordManagerIgnore = {
  "data-1p-ignore": true,
  "data-bwignore": true,
  "data-lpignore": "true",
  "data-form-type": "other",
};

/** The list under the mouse, while a move is being handled. */
const pointed: { list?: Element | null } = {};

const beforeMove = ({ target }: Event) => {
  const list =
    target instanceof Element ? target.closest('[role="listbox"]') : null;
  pointed.list = list;
  // What the SDK writes lands here, and not in the list.
  if (list)
    Object.defineProperty(list, "scrollTop", {
      value: list.scrollTop,
      writable: true,
      configurable: true,
    });
};
const afterMove = () => {
  if (pointed.list) Reflect.deleteProperty(pointed.list, "scrollTop");
};

/**
 * Keeps lists still under the mouse. UI SDK scrolls the row it is on fully into view, so a row cut
 * off at an edge would move the list, and only its Listbox and Command can turn that off. The arrow
 * keys still scroll. Calling it again adds nothing.
 */
export function keepListsStill() {
  window.addEventListener("pointermove", beforeMove, true);
  window.addEventListener("pointermove", afterMove);
}
