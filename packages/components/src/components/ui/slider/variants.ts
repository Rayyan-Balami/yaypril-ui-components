import { cn } from "@/lib/ui/utils";

/** The column that holds the value or a label, and the control. */
export const sliderClass = cn(
  "flex w-full min-w-0 flex-col gap-3",
  "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-fit data-[orientation=vertical]:items-center",
);

/** The value as text. */
export const sliderValueClass = "text-sm text-muted-foreground tabular-nums";

/** Where a press lands: taller than the rail, so it is easy to hit. */
export const sliderControlClass = cn(
  "flex h-5 w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-default data-disabled:opacity-40",
  "data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-5 data-[orientation=vertical]:grow data-[orientation=vertical]:justify-center",
);

/** The rail. */
export const sliderTrackClass = cn(
  "relative block h-1.5 w-full rounded-full bg-muted",
  "data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-1.5 data-[orientation=vertical]:self-stretch",
);

/** The part of the rail up to the thumb, or between two. */
export const sliderIndicatorClass = "block rounded-full bg-primary";

/** What is dragged. */
export const sliderThumbClass = cn(
  "block size-4 rounded-full border border-primary bg-background shadow-xs",
  "transition-shadow motion-reduce:transition-none",
  "not-data-disabled:hover:ring-4 not-data-disabled:hover:ring-ring/20 data-dragging:ring-4 data-dragging:ring-ring/20",
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-focus-visible:outline-solid data-disabled:opacity-100",
);
