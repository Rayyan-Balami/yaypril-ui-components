import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function FieldDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Email</FieldLabel>
      <Input name="email" type="email" placeholder="you@example.com" />
      <FieldDescription>Used for receipts and account mail.</FieldDescription>
    </Field>
  );
}
