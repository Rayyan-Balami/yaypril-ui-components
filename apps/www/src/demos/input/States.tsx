import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function InputStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field invalid>
        <FieldLabel>Email</FieldLabel>
        <Input name="email-error" type="email" defaultValue="not-an-email" />
        <FieldError match>Enter a valid email address.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Team</FieldLabel>
        <Input name="team" defaultValue="Acme Inc" readOnly />
      </Field>
      <Field disabled>
        <FieldLabel>Invite</FieldLabel>
        <Input name="invite" defaultValue="locked" disabled />
      </Field>
    </div>
  );
}
