import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function FieldInvalidDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field invalid>
        <FieldLabel>Username</FieldLabel>
        <Input name="taken-username" defaultValue="hollis" />
        <FieldError match>That username is already taken.</FieldError>
      </Field>
      <Field invalid>
        <FieldLabel>Invite code</FieldLabel>
        <Input name="invite-code" defaultValue="??" />
        <FieldDescription>Marked invalid without a message.</FieldDescription>
      </Field>
    </div>
  );
}
