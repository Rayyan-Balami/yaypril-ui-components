import type { FieldSize } from "@/components/ui/field/variants";

/** The side of a slot, which matches the height of the other fields, and its text size. */
export const otpInputSizeClass: Record<FieldSize, string> = {
  xs: "text-xs [--otp-slot:1.75rem]",
  sm: "text-sm [--otp-slot:2rem]",
  default: "text-sm [--otp-slot:2.25rem]",
  lg: "text-base [--otp-slot:2.5rem]",
};
