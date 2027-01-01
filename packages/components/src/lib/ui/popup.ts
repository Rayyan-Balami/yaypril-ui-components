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
export const listPanelClass =
  "max-h-[min(var(--available-height),20rem)] w-auto min-w-(--anchor-width) gap-px p-0";

/** Inner scroller for a list panel. The panel keeps the border; this carries the fade. */
export const listScrollerClass =
  "scroll-fade-y scrollbar-thin flex min-h-0 flex-1 flex-col gap-px overflow-y-auto overscroll-contain p-1.5";

/** A rule across a list popup, edge to edge: -mx matches the list's padding. It never shrinks. */
export const listSeparatorClass = "-mx-1.5 my-1.5 h-px shrink-0 bg-border";

/** Row style: "destructive" for actions such as delete. */
export type ListItemVariant = "default" | "destructive";

// The highlight fill shows where the keyboard is, so the SDK's ring on top of it is turned off.
// A row is as tall on a touch screen as anywhere else: the SDK makes it taller there.
const listItemBase =
  "min-h-8 cursor-pointer rounded-md py-1 outline-none data-disabled:cursor-default data-disabled:opacity-40 aria-disabled:cursor-default aria-disabled:opacity-40";

const listItemVariant: Record<ListItemVariant, string> = {
  default: "",
  destructive:
    "bg-destructive/10 text-destructive data-highlighted:bg-destructive/20 data-highlighted:text-destructive",
};

/**
 * Link rows (`MenuItem asChild`, `CommandItem asChild`). The wrapper draws no box, so the look has
 * to be set on the link itself, or it keeps the plain link underline and corners.
 */
export const listLinkClass =
  "[&>a]:min-h-8 [&>a]:outline-none [&>a]:cursor-pointer [&>a]:rounded-md [&>a]:text-inherit [&>a]:no-underline";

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

/** A row's text. */
export const listItemTextClass = `min-w-0 flex-1 truncate ${matchClass}`;

/** Shared label chrome for list groups. */
export const listGroupLabelClass =
  "px-2 py-1.5 text-xs font-medium text-muted-foreground select-none";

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

/** Every popup: white surface, soft shadow, and it grows out of its trigger as it fades. */
export const popupClass = [
  "border-border bg-popover text-start text-popover-foreground shadow-popup",
  "data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:scale-96 data-ending-style:opacity-0",
  "transition-[opacity,scale] motion-reduce:transition-none",
].join(" ");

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
