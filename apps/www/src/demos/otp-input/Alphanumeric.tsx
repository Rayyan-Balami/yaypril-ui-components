import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  OtpInput,
  OtpInputGroup,
  OtpInputSeparator,
  OtpInputSlot,
} from "@/components/ui/otp-input";

export function OtpInputAlphanumericDemo() {
  return (
    <Field className="w-fit">
      <FieldLabel>Recovery code</FieldLabel>
      <OtpInput name="recovery" maxLength={8} pattern="alphanumeric">
        <OtpInputGroup>
          <OtpInputSlot index={0} />
          <OtpInputSlot index={1} />
          <OtpInputSlot index={2} />
          <OtpInputSlot index={3} />
        </OtpInputGroup>
        <OtpInputSeparator />
        <OtpInputGroup>
          <OtpInputSlot index={4} />
          <OtpInputSlot index={5} />
          <OtpInputSlot index={6} />
          <OtpInputSlot index={7} />
        </OtpInputGroup>
      </OtpInput>
      <FieldDescription>Letters and numbers, like AB12-CD34.</FieldDescription>
    </Field>
  );
}
