import { type FieldSize, fieldSizeClass } from "@/components/ui/field/variants";
import { touchTargetClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** The combobox and its popup, under each other. */
export const comboboxClass = "flex w-full flex-col gap-2";

/** Native control styles for `variant="panel"`. */
export function comboboxPanelInputVariants({ size }: { size: FieldSize }) {
  return cn(
    "w-full border-0 bg-transparent text-foreground shadow-none outline-none select-none",
    "rounded-none placeholder:text-muted-foreground focus-visible:outline-none",
    "disabled:cursor-default disabled:opacity-40",
    "aria-invalid:text-destructive user-invalid:text-destructive",
    fieldSizeClass[size],
  );
}

/** The search row at the top of the list, around the input with `variant="panel"`. */
export const comboboxSearchClass =
  "flex w-full min-w-0 shrink-0 border-b border-border";

/**
 * A grouped input among chips: as tall as a chip, taking the rest of the row. With no chips its text
 * starts where a plain field's does.
 */
export const comboboxChipsInputClass =
  "in-data-[slot=combobox-chips]:h-6 in-data-[slot=combobox-chips]:w-auto in-data-[slot=combobox-chips]:min-w-16 " +
  "[[data-slot=combobox-chips]:not(:has([data-slot=combobox-chip]))_&]:ps-[7px]";

/** One chosen value. */
export const comboboxChipClass =
  "inline-flex h-6 shrink-0 items-center gap-1 whitespace-nowrap rounded-sm bg-secondary px-1.5 text-xs";

/** The button that removes it. */
export const comboboxChipRemoveClass = cn(
  touchTargetClass,
  "inline-flex size-4 cursor-pointer outline-ring focus-visible:outline-2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground",
);

/** The chosen values, and the input after them. On one line, those that do not fit are cut off until they are counted. */
export const comboboxChipsClass =
  "flex w-full min-w-0 flex-wrap items-center gap-[5px] has-data-[slot=combobox-chips-overflow]:overflow-x-clip";

/** Counts the chips that do not fit. */
export const comboboxChipsOverflowClass =
  "shrink-0 whitespace-nowrap text-xs text-muted-foreground";

/** Names the combobox. */
export const comboboxLabelClass =
  "cursor-default text-sm font-medium text-foreground";

/** An item: its text, and the check at the end. */
export const comboboxItemClass = "justify-between gap-3";
