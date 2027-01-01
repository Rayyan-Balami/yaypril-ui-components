import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  PasswordInput,
  PasswordInputToggle,
} from "@/components/ui/password-input";

export function PasswordInputCapsLockDemo() {
  return (
    <Field className="group/caps w-full max-w-sm">
      <FieldLabel>Password</FieldLabel>
      <PasswordInput name="caps-password">
        <PasswordInputToggle />
      </PasswordInput>
      <FieldDescription className="group-has-data-capslock/caps:hidden">
        Focus the field and press Caps Lock.
      </FieldDescription>
      <p
        className="hidden text-sm text-destructive group-has-data-capslock/caps:block"
        role="status"
      >
        Caps Lock is on.
      </p>
    </Field>
  );
}
