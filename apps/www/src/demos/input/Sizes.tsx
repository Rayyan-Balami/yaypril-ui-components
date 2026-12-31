import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function InputSizesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>Extra small</FieldLabel>
        <Input size="xs" name="size-xs" placeholder="xs" />
      </Field>
      <Field>
        <FieldLabel>Small</FieldLabel>
        <Input size="sm" name="size-sm" placeholder="sm" />
      </Field>
      <Field>
        <FieldLabel>Default</FieldLabel>
        <Input name="size-default" placeholder="default" />
      </Field>
      <Field>
        <FieldLabel>Large</FieldLabel>
        <Input size="lg" name="size-lg" placeholder="lg" />
      </Field>
    </div>
  );
}
