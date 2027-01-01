import { touchTargetClass } from "@/lib/ui/control";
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
  "relative block h-1.5 w-full rounded-full bg-secondary",
  "data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-1.5 data-[orientation=vertical]:self-stretch",
);

/** The part of the rail up to the thumb, or between two. */
export const sliderIndicatorClass = "block rounded-full bg-primary";

/** What is dragged: a pill along the rail. */
export const sliderThumbClass = cn(
  touchTargetClass,
  "block h-4 w-6 rounded-full border-0 bg-white ring-1 ring-border-strong",
  "[[data-orientation=vertical]>&]:h-6 [[data-orientation=vertical]>&]:w-4",
  // It gets longer while it is dragged, as that of a switch does.
  "transition-[width,height] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
  "data-dragging:w-7 [[data-orientation=vertical]>&]:data-dragging:h-7 [[data-orientation=vertical]>&]:data-dragging:w-4",
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-focus-visible:outline-solid data-disabled:opacity-100",
);
