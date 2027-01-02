import { firstLineClass, hitAreaClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** A group, one under the other. */
export const radioGroupClass = "flex flex-col gap-3";

/** The circle of one option. */
export const radioGroupItemClass = cn(
  "group/radio inline-flex cursor-pointer align-middle size-4 shrink-0 items-center justify-center rounded-full border border-input bg-card",
  "transition-[color,background-color,border-color] motion-reduce:transition-none",
  "not-data-disabled:not-data-checked:not-aria-invalid:hover:border-border-hover",
  "data-checked:border-primary data-checked:bg-primary",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  firstLineClass,
  hitAreaClass,
  "[--control-size:1rem]",
  "aria-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-40",
);

/** The dot, which grows in when its option is chosen. */
export const radioGroupItemDotClass = cn(
  "size-2 scale-75 text-primary-foreground opacity-0",
  "transition-[scale,opacity] motion-reduce:scale-100 motion-reduce:transition-opacity",
  "group-data-checked/radio:scale-100 group-data-checked/radio:opacity-100",
);
