import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextareaSizesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>Extra small</FieldLabel>
        <Textarea size="xs" name="area-xs" placeholder="xs" />
      </Field>
      <Field>
        <FieldLabel>Small</FieldLabel>
        <Textarea size="sm" name="area-sm" placeholder="sm" />
      </Field>
      <Field>
        <FieldLabel>Default</FieldLabel>
        <Textarea name="area-default" placeholder="default" />
      </Field>
      <Field>
        <FieldLabel>Large</FieldLabel>
        <Textarea size="lg" name="area-lg" placeholder="lg" />
      </Field>
    </div>
  );
}
