import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextareaDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Bio</FieldLabel>
      <Textarea name="bio" placeholder="Write something..." />
      <FieldDescription>A few sentences is fine.</FieldDescription>
    </Field>
  );
}
