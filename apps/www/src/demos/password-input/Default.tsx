import { Field, FieldLabel } from "@/components/ui/field";
import {
  PasswordInput,
  PasswordInputToggle,
} from "@/components/ui/password-input";

export function PasswordInputDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Password</FieldLabel>
      <PasswordInput name="password">
        <PasswordInputToggle />
      </PasswordInput>
    </Field>
  );
}
