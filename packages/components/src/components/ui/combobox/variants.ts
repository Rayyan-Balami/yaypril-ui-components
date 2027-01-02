import { touchTargetClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** The combobox and its popup, under each other. */
export const comboboxClass = "flex w-full flex-col gap-2";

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
