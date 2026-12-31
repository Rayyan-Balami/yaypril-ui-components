import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function InputDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Username</FieldLabel>
      <Input name="username" placeholder="hollis" autoComplete="username" />
      <FieldDescription>Letters and numbers only.</FieldDescription>
    </Field>
  );
}
