import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/components/ui/number-input";

export function NumberInputStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>Seats included</FieldLabel>
        <NumberInput defaultValue={5} readOnly>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>Set by your plan.</FieldDescription>
      </Field>
      <Field disabled>
        <FieldLabel>Quantity</FieldLabel>
        <NumberInput defaultValue={3}>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>Sold out.</FieldDescription>
      </Field>
    </div>
  );
}
