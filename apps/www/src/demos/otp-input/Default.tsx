import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  OtpInput,
  OtpInputGroup,
  OtpInputSeparator,
  OtpInputSlot,
} from "@/components/ui/otp-input";

export function OtpInputDemo() {
  return (
    <Field className="w-fit">
      <FieldLabel>Verification code</FieldLabel>
      <OtpInput name="code">
        <OtpInputGroup>
          <OtpInputSlot index={0} />
          <OtpInputSlot index={1} />
          <OtpInputSlot index={2} />
        </OtpInputGroup>
        <OtpInputSeparator />
        <OtpInputGroup>
          <OtpInputSlot index={3} />
          <OtpInputSlot index={4} />
          <OtpInputSlot index={5} />
        </OtpInputGroup>
      </OtpInput>
      <FieldDescription>Paste one, or type it.</FieldDescription>
    </Field>
  );
}
