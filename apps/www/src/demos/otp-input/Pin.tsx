import { Field, FieldLabel } from "@/components/ui/field";
import {
  OtpInput,
  OtpInputGroup,
  OtpInputSlot,
} from "@/components/ui/otp-input";

export function OtpInputPinDemo() {
  return (
    <Field className="w-fit">
      <FieldLabel>PIN</FieldLabel>
      <OtpInput name="pin" maxLength={4} autoComplete="off">
        <OtpInputGroup className="gap-2">
          {[0, 1, 2, 3].map((index) => (
            <OtpInputSlot key={index} index={index} className="rounded-md" />
          ))}
        </OtpInputGroup>
      </OtpInput>
    </Field>
  );
}
