import { cn } from "@/lib/ui/utils";

/** The label and the value share the first row, and the bar takes the one below. */
export const progressClass = "flex w-full min-w-0 flex-wrap gap-3";

/** The name of the task. */
export const progressLabelClass = "text-sm font-medium";

/** How far it is, at the end of the row. */
export const progressValueClass =
  "ms-auto text-sm text-muted-foreground tabular-nums";

/** The rail. */
export const progressTrackClass =
  "relative block h-1.5 w-full overflow-hidden rounded-full bg-secondary";

/** What fills the rail. While the end is not known, a part of it moves along. */
export const progressIndicatorClass = cn(
  "block h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none",
  "data-indeterminate:w-2/5 data-indeterminate:bg-none data-indeterminate:bg-primary",
  "motion-safe:data-indeterminate:animate-progress motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:opacity-40",
);
