import {
  inputGroupBoxClass,
  inputGroupControlClass,
} from "@/components/ui/input-group/variants";
import { cn } from "@/lib/ui/utils";

/** A step button: a square as tall as the group, with a line between it and the number. */
export const numberInputButtonClass = cn(
  "flex aspect-square h-full w-auto shrink-0 cursor-pointer items-center justify-center rounded-none border-0 border-border bg-transparent text-muted-foreground outline-none",
  "transition-colors motion-reduce:transition-none",
  "not-data-disabled:hover:bg-accent not-data-disabled:hover:text-foreground",
  "data-disabled:cursor-not-allowed data-disabled:text-muted-foreground/40 data-disabled:opacity-100 [&_svg:not([class*='size-'])]:size-4",
  // Only a button at its limit is lighter: with the whole field disabled, the group fades already.
  "[[data-slot=number-input-group][data-disabled]_&]:text-muted-foreground",
);

/** The number input. */
export const numberInputClass = "w-full min-w-0";

/** Where the number is typed. */
export const numberInputControlClass = cn(
  inputGroupControlClass,
  "m-0 h-full w-full px-3 text-start text-[length:inherit] tabular-nums pointer-coarse:text-base",
  // Between two buttons it is centred.
  "[[data-slot=number-input-group]:has([data-slot=number-input-decrement])_&]:px-1 [[data-slot=number-input-group]:has([data-slot=number-input-decrement])_&]:text-center",
);

/** The box around the number and its buttons. */
export const numberInputGroupClass = cn(
  inputGroupBoxClass,
  "overflow-hidden data-disabled:opacity-40",
);

/** What changes the number while it is dragged. */
export const numberInputScrubAreaClass = "touch-none select-none";

/** What stands in for the pointer during a drag. */
export const numberInputScrubAreaCursorClass =
  "z-50 [&>svg:not([class*='size-'])]:size-5";
