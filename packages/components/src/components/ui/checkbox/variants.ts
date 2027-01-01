import { hitAreaClass, inLabelClass } from "@/lib/ui/control";

/** The box. Its corners are fixed: following --radius would turn a box this small into a circle. */
export const checkboxClass = `align-middle rounded-[4px] [--control-size:1rem] not-data-disabled:not-data-checked:not-data-indeterminate:not-aria-invalid:hover:border-border-hover ${inLabelClass} ${hitAreaClass}`;

/** A group, one under the other. */
export const checkboxGroupClass = "flex flex-col items-start gap-3";

/** The check, hidden while the box is mixed. */
export const checkboxCheckClass =
  "size-3.5 group-data-indeterminate/indicator:hidden";

/** The line of a mixed box. */
export const checkboxMixedClass =
  "hidden size-3.5 group-data-indeterminate/indicator:block";
