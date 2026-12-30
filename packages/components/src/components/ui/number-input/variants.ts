import { cn } from "@/lib/ui/utils";

/** A step button: a square as tall as the group, with a line between it and the number. */
export const numberInputButtonClass = cn(
  "flex aspect-square h-full w-auto shrink-0 cursor-pointer items-center justify-center rounded-none border-0 border-border bg-transparent text-muted-foreground outline-none",
  "transition-colors duration-(--duration-ui) ease-[var(--ease-in)] motion-reduce:transition-none",
  "not-data-disabled:hover:bg-muted not-data-disabled:hover:text-foreground",
  "data-disabled:cursor-not-allowed data-disabled:text-muted-foreground/40 data-disabled:opacity-100 [&_svg]:size-4",
  // Only a button at its limit is lighter: with the whole field disabled, the group fades already.
  "[[data-slot=number-input-group][data-disabled]_&]:text-muted-foreground",
);
