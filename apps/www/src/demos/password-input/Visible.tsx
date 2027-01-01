import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  PasswordInput,
  PasswordInputToggle,
} from "@/components/ui/password-input";

export function PasswordInputVisibleDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Wi-Fi password</FieldLabel>
      <PasswordInput
        name="wifi"
        autoComplete="off"
        defaultValue="lemon-kettle-42"
        defaultVisible
        readOnly
      >
        <PasswordInputToggle />
      </PasswordInput>
      <FieldDescription>
        Guests read it from here, so it starts shown.
      </FieldDescription>
    </Field>
  );
}
