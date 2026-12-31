import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function InputTypesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input name="email" type="email" placeholder="you@example.com" />
      </Field>
      <Field>
        <FieldLabel>Website</FieldLabel>
        <Input name="website" type="url" placeholder="https://" />
      </Field>
      <Field>
        <FieldLabel>Arrival</FieldLabel>
        <Input name="arrival" type="time" defaultValue="16:30" />
      </Field>
      <Field>
        <FieldLabel>Photo</FieldLabel>
        <Input name="photo" type="file" accept="image/*" />
      </Field>
    </div>
  );
}
