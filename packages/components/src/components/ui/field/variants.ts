/** Height and text size shared by every form field. */
export type FieldSize = "xs" | "sm" | "default" | "lg";

/** Where the control of a field sits: under its label, beside it, or by the room there is. */
export type FieldOrientation = "vertical" | "horizontal" | "responsive";

/** A field: its label, its control and what is said about it, under each other. */
export const fieldClass = "flex min-w-0 flex-col gap-1.5";

/** Classes for FieldGroup. */
export const fieldGroupClass =
  "@container/field-group mt-3.5 flex flex-col gap-4";

/** Classes for FieldDescription. */
export const fieldDescriptionClass = "text-sm text-muted-foreground";

/** Classes for FieldError. */
export const fieldErrorClass = "text-sm text-destructive";

/** The direction of a field. Beside several lines of text the control lines up with the first. */
export const fieldOrientationClass: Record<FieldOrientation, string> = {
  vertical: "",
  horizontal:
    "flex-row items-center gap-3 has-data-[slot=field-content]:items-start *:data-[slot=field-label]:flex-auto",
  responsive:
    "@md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-3 @md/field-group:has-data-[slot=field-content]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto",
};

/** Classes for FieldLabel. With a checkbox, a radio or a switch in it, the two are side by side. */
export const fieldLabelClass =
  "block text-sm font-medium text-foreground " +
  "has-[>[data-slot=checkbox],>[data-slot=radio],>[data-slot=switch]]:inline-flex has-[>[data-slot=checkbox],>[data-slot=radio],>[data-slot=switch]]:items-start has-[>[data-slot=checkbox],>[data-slot=radio],>[data-slot=switch]]:gap-1.5";

/** A FieldLabel around a whole Field: a card that can be pressed anywhere, and shows when its control is on. */
export const fieldCardClass =
  "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border *:data-[slot=field]:p-3 " +
  "transition-colors motion-reduce:transition-none has-[>[data-slot=field]]:not-has-data-disabled:hover:bg-accent/50 " +
  "has-[>[data-slot=field]]:has-data-checked:border-primary/30 has-[>[data-slot=field]]:has-data-checked:bg-primary/5 " +
  "has-[>[data-slot=field]]:has-focus-visible:border-border-strong";

/** Height and padding for Input-sized fields. */
export const fieldSizeClass: Record<FieldSize, string> = {
  xs: "h-7 rounded-[min(var(--radius-md),10px)] px-2 text-xs [--file-line:1.75rem]",
  sm: "h-8 px-2.5 text-sm [--file-line:2rem]",
  default: "h-9 px-3 text-sm [--file-line:2.25rem]",
  lg: "h-10 px-4 text-base [--file-line:2.5rem]",
};

/** Min height and padding for Textarea. */
export const fieldAreaSizeClass: Record<FieldSize, string> = {
  xs: "min-h-16 px-2 py-1 text-xs",
  sm: "min-h-20 px-2.5 py-1.5 text-sm",
  default: "min-h-24 px-3 py-2 text-sm",
  lg: "min-h-32 px-4 py-3 text-base",
};

/** Shared chrome for Input and Textarea. Size classes stay on the control. */
export const fieldControlClass =
  "block w-full min-w-0 rounded-lg border border-input bg-card text-foreground placeholder:text-muted-foreground " +
  // An iPhone zooms in on a field with smaller text.
  "pointer-coarse:text-base " +
  "transition-colors not-disabled:not-focus:not-aria-invalid:not-user-invalid:hover:border-border-hover motion-reduce:transition-none " +
  // A file input: a line as tall as the box puts its button and its text in the middle.
  "[[type=file]&]:leading-[calc(var(--file-line)-2px)] [[type=file]&]:py-0 [[type=file]&]:text-muted-foreground file:me-3 file:border-0 file:bg-transparent file:p-0 file:font-medium file:text-foreground " +
  "outline-none " +
  "aria-invalid:border-destructive user-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-40";

/** A button that opens a popup and shows its value: a field's width, less what stands beside it, with the icon at the end. */
export const fieldTriggerClass =
  "w-full min-w-0 shrink justify-between text-start font-normal aria-invalid:border-destructive";

/** The value in that button, or the placeholder while there is none. */
export const fieldTriggerValueClass =
  "truncate data-placeholder:text-muted-foreground";

/** Inputs keep a strong border for as long as they are focused. */
export const fieldFocusClass = "focus:border-border-strong";

/** Classes for FieldLegend. */
export const fieldLegendClass =
  "mb-3 text-base font-medium data-[variant=label]:mb-1.5 data-[variant=label]:text-sm";

/** Classes for FieldSeparator. */
export const fieldSeparatorClass =
  "flex items-center gap-3 text-xs text-muted-foreground";

/** Classes for FieldTitle. */
export const fieldTitleClass = "block text-sm font-medium";

/** Classes for FieldContent. */
export const fieldContentClass = "flex min-w-0 flex-1 flex-col gap-1";
