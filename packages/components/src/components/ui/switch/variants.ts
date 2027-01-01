import { hitAreaClass, inLabelClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** Size of the switch. */
export type SwitchSize = "sm" | "default";

/** The track. It reads its size from `data-size`. */
export const switchClass = cn(
  "group/switch inline-flex align-middle h-4.5 w-8 shrink-0 cursor-pointer items-center rounded-full border border-input bg-secondary p-0 data-[size=sm]:h-3.5 data-[size=sm]:w-6",
  inLabelClass,
  hitAreaClass,
  // --switch-travel is how far the thumb moves.
  "[--control-size:1.125rem] [--switch-travel:15px] data-[size=sm]:[--control-size:0.875rem] data-[size=sm]:[--switch-travel:11px]",
  "transition-[background-color,border-color] motion-reduce:transition-none",
  "not-data-disabled:not-data-checked:not-aria-invalid:not-focus-visible:hover:border-border-hover",
  // Keyboard focus reads as on a field: a stronger border, no outline. A click leaves no mark.
  "outline-none",
  "focus-visible:border-border-strong",
  "data-checked:border-foreground data-checked:bg-foreground",
  // Checked, the border is already strong, so focus is an outline.
  "data-checked:focus-visible:outline-2 data-checked:focus-visible:outline-offset-2 data-checked:focus-visible:outline-ring data-checked:focus-visible:outline-solid",
  "aria-invalid:border-destructive data-disabled:cursor-default data-disabled:opacity-40 data-readonly:cursor-default",
);

/** The dot that moves along it. */
export const switchThumbClass =
  "size-3.5 group-data-[size=sm]/switch:size-2.5 translate-x-px rounded-full bg-muted-foreground data-checked:ms-0 transition-[translate,background-color] motion-reduce:transition-[background-color] data-checked:translate-x-(--switch-travel) rtl:-translate-x-px rtl:data-checked:-translate-x-(--switch-travel) data-checked:bg-background";
