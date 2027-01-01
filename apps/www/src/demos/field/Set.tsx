import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function FieldSetDemo() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Address</FieldLegend>
      <FieldDescription>Where we send your order.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel>Street address</FieldLabel>
          <Input name="street" autoComplete="street-address" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel>City</FieldLabel>
            <Input name="city" autoComplete="address-level2" />
          </Field>
          <Field>
            <FieldLabel>Postal code</FieldLabel>
            <Input name="postal-code" autoComplete="postal-code" />
          </Field>
        </div>
        <FieldSet>
          <FieldLegend variant="label">Extras</FieldLegend>
          <Field orientation="horizontal" className="gap-2">
            <Checkbox name="gift-wrap" />
            <FieldLabel>Gift wrap</FieldLabel>
          </Field>
          <Field orientation="horizontal" className="gap-2">
            <Checkbox name="signature" />
            <FieldLabel>Ask for a signature</FieldLabel>
          </Field>
        </FieldSet>
      </FieldGroup>
    </FieldSet>
  );
}
