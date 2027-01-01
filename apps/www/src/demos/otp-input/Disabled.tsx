import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  OtpInput,
  OtpInputGroup,
  OtpInputSlot,
} from "@/components/ui/otp-input";

export function OtpInputDisabledDemo() {
  return (
    <Field className="w-fit">
      <FieldLabel>Verification code</FieldLabel>
      <OtpInput disabled defaultValue="482913">
        <OtpInputGroup>
          <OtpInputSlot index={0} />
          <OtpInputSlot index={1} />
          <OtpInputSlot index={2} />
          <OtpInputSlot index={3} />
          <OtpInputSlot index={4} />
          <OtpInputSlot index={5} />
        </OtpInputGroup>
      </OtpInput>
      <FieldDescription>Already checked.</FieldDescription>
    </Field>
  );
}
