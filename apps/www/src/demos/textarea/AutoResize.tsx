import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextareaAutoResizeDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Delivery notes</FieldLabel>
      <Textarea
        name="delivery-notes"
        autoResize
        size="sm"
        className="max-h-48"
      />
      <FieldDescription>Grows as you type, then scrolls.</FieldDescription>
    </Field>
  );
}
