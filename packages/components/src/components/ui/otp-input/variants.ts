import type { FieldSize } from "@/components/ui/field/variants";
import { cn } from "@/lib/ui/utils";

/** The side of a slot, which matches the height of the other fields, and its text size. */
export const otpInputSizeClass: Record<FieldSize, string> = {
  xs: "text-xs [--otp-slot:1.75rem]",
  sm: "text-sm [--otp-slot:2rem]",
  default: "text-sm [--otp-slot:2.25rem]",
  lg: "text-base [--otp-slot:2.5rem]",
};

/** The code. It fades as a whole while it is disabled. */
export const otpInputClass =
  "group/otp inline-flex w-fit items-center gap-2 max-w-full has-[input:disabled]:opacity-40";

/** Slots that touch each other. */
export const otpInputGroupClass = "flex";

/** The mark between two groups. */
export const otpInputSeparatorClass =
  "flex text-muted-foreground [&_svg:not([class*='size-'])]:size-4";

/** The box of one character. */
export const otpInputSlotClass = cn(
  "relative grid size-(--otp-slot) place-items-center border border-input bg-card tabular-nums text-[length:inherit] font-medium first:rounded-s-lg last:rounded-e-lg",
  "transition-colors motion-reduce:transition-none",
  "not-first:-ms-px data-active:z-1 data-active:border-border-strong data-active:outline-none",
  "group-not-has-[input:disabled,input:focus-visible,[aria-invalid=true],input:user-invalid]/otp:group-hover/otp:border-border-hover",
  "group-has-[[aria-invalid=true],input:user-invalid]/otp:border-destructive",
  // The whole field fades, with its separators.
  "data-disabled:opacity-100",
  "data-fake-caret:empty:after:h-[1em] data-fake-caret:empty:after:w-px data-fake-caret:empty:after:bg-current data-fake-caret:after:motion-safe:animate-pulse",
);
