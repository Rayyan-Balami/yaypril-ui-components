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
  "group/otp w-fit max-w-full has-[input:disabled]:opacity-40";

/** The mark between two groups. */
export const otpInputSeparatorClass = "[&_svg:not([class*='size-'])]:size-4";

/** The box of one character. */
export const otpInputSlotClass = cn(
  "size-(--otp-slot) border-input bg-card text-[length:inherit] font-medium first:rounded-s-lg last:rounded-e-lg",
  "transition-colors motion-reduce:transition-none",
  "data-active:border-border-strong data-active:outline-none",
  "group-not-has-[input:disabled,input:focus-visible,[aria-invalid=true],input:user-invalid]/otp:group-hover/otp:border-border-hover",
  "group-has-[[aria-invalid=true],input:user-invalid]/otp:border-destructive",
  // The whole field fades, with its separators.
  "data-disabled:opacity-100",
  "data-fake-caret:after:motion-safe:animate-pulse",
);
