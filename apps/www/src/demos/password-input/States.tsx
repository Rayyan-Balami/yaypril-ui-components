import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  PasswordInput,
  PasswordInputToggle,
} from "@/components/ui/password-input";

export function PasswordInputStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field invalid>
        <FieldLabel>Password</FieldLabel>
        <PasswordInput name="wrong-password" defaultValue="hunter2">
          <PasswordInputToggle />
        </PasswordInput>
        <FieldError>That is not the password.</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Password</FieldLabel>
        <PasswordInput name="managed-password" defaultValue="hunter22">
          <PasswordInputToggle />
        </PasswordInput>
        <FieldDescription>Your team manages this one.</FieldDescription>
      </Field>
    </div>
  );
}
