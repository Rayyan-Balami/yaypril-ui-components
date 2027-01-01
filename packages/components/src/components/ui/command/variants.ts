import { cn } from "@/lib/ui/utils";

/** A command row: a list row with more room. A link inside it is the row, so it takes the same. */
export const commandItemClass = "px-3 py-2 [&>a]:px-3 [&>a]:py-2";

/** Lines what sits outside the list (the search field, the footer) up with the rows' content. */
export const commandInsetClass = "px-4.5";

/** The panel. */
export const commandClass =
  "w-full rounded-xl bg-popover text-popover-foreground";

/** What it says when nothing matches. */
export const commandEmptyClass = "hidden py-6 text-center data-empty:block";

/** The keys of a command. */
export const commandShortcutClass = "text-xs tracking-widest";

/** The icon of a command. */
export const commandItemIconClass =
  "text-muted-foreground [&_svg:not([class*='size-'])]:size-4";

/** A dialog for a command. It hangs from near the top, so the field stays put as the list changes. */
export const commandDialogClass =
  "mt-[18dvh] mb-auto max-h-[72dvh] w-[min(36rem,calc(100%-2rem))] gap-0 overflow-hidden p-0 **:data-[slot=command]:rounded-none **:data-[slot=command]:border-0";

/** The strip under the list. Hidden on touch screens, which have no keys. */
export const commandFooterClass = cn(
  "flex flex-wrap items-center gap-4 pt-2 pb-3 text-xs text-muted-foreground pointer-coarse:hidden",
  commandInsetClass,
);

/** A key, and what it does. */
export const commandHintClass = "flex items-center gap-1.5";

/** The search row: an input group flush with the panel, with no border of its own. */
export const commandSearchClass =
  "rounded-none border-0 bg-transparent ps-4.5! pe-4.5! mt-1.5";

/** The field in the search row. */
export const commandInputClass = "h-full!";

/** The name of a group, in line with the rows. */
export const commandGroupLabelClass = "px-3";
