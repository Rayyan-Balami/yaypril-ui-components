import {
  OTPInputGroup as OtpInputGroupPrimitive,
  OTPInput as OtpInputPrimitive,
  OTPInputSeparator as OtpInputSeparatorPrimitive,
  OTPInputSlot as OtpInputSlotPrimitive,
} from "@ui-sdk/react/otp-input";
import type { ComponentProps, ReactNode } from "react";
import type { FieldSize } from "@/components/ui/field/variants";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import {
  otpInputClass,
  otpInputGroupClass,
  otpInputSeparatorClass,
  otpInputSizeClass,
  otpInputSlotClass,
} from "./variants";

/** A one-time code. It is one native input under all the slots, so the browser can fill it. */
function OtpInput({
  size = "default",
  className,
  ...props
}: ComponentProps<typeof OtpInputPrimitive> & {
  className?: string;
  /** Size of each slot. Defaults to "default". */
  size?: FieldSize;
}) {
  return (
    <OtpInputPrimitive
      {...props}
      data-size={size}
      className={cn(otpInputClass, otpInputSizeClass[size], className)}
    />
  );
}

/** Shows one character, the one at `index`. */
function OtpInputSlot({
  className,
  ...props
}: ComponentProps<typeof OtpInputSlotPrimitive> & { className?: string }) {
  return (
    <OtpInputSlotPrimitive
      {...props}
      className={cn(otpInputSlotClass, className)}
    />
  );
}

/** A mark between two groups. */
function OtpInputSeparator({
  className,
  children,
  ...props
}: ComponentProps<typeof OtpInputSeparatorPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <OtpInputSeparatorPrimitive
      {...props}
      className={cn(otpInputSeparatorClass, className)}
    >
      {children ?? <Icon name="minus" />}
    </OtpInputSeparatorPrimitive>
  );
}

/** Slots that touch each other. */
function OtpInputGroup({
  className,
  ...props
}: ComponentProps<typeof OtpInputGroupPrimitive> & { className?: string }) {
  return (
    <OtpInputGroupPrimitive
      {...props}
      className={cn(otpInputGroupClass, className)}
    />
  );
}

export { OtpInput, OtpInputGroup, OtpInputSeparator, OtpInputSlot };
