import { cn } from "@/lib/ui/utils";

/** Classes for Label and FieldLabel: every label does something when clicked, unless its control is off. */
export const labelCursorClass =
  "cursor-pointer has-data-disabled:cursor-default data-disabled:cursor-default";

/** Classes for Label. */
export const labelClass = cn(
  "inline-flex items-start gap-1.5 text-sm font-medium text-foreground",
  labelCursorClass,
  "peer-disabled:cursor-default peer-disabled:opacity-40",
);
