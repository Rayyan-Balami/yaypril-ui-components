import { firstLineClass, hitAreaClass } from "@/lib/ui/control";

/** The box. Its corners are fixed: following --radius would turn a box this small into a circle. */
export const checkboxClass = `inline-flex size-4 shrink-0 cursor-pointer items-center justify-center border border-input bg-card align-middle text-primary-foreground contain-layout transition-[color,background-color,border-color] motion-reduce:transition-none rounded-[4px] [--control-size:1rem] data-checked:bg-primary data-indeterminate:bg-primary not-aria-invalid:data-checked:border-primary not-aria-invalid:data-indeterminate:border-primary aria-invalid:border-destructive outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-40 not-data-disabled:not-data-checked:not-data-indeterminate:not-aria-invalid:hover:border-border-hover ${firstLineClass} ${hitAreaClass}`;

/** A group, one under the other. */
export const checkboxGroupClass = "flex flex-col items-start gap-3";

/** What holds the mark. */
export const checkboxIndicatorClass =
  "group/indicator flex data-unchecked:invisible";

/** The check, hidden while the box is mixed. */
export const checkboxCheckClass =
  "size-3.5 group-data-indeterminate/indicator:hidden";

/** The line of a mixed box. */
export const checkboxMixedClass =
  "hidden size-3.5 group-data-indeterminate/indicator:block";
