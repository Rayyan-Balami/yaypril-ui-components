import {
  Field,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function RadioGroupStatesDemo() {
  return (
    <div className="flex flex-col items-start gap-6">
      <FieldSet disabled>
        <FieldLegend>Disabled</FieldLegend>
        <RadioGroup defaultValue="on" disabled>
          <Label className="font-normal">
            <RadioGroupItem value="on" />
            On
          </Label>
          <Label className="font-normal">
            <RadioGroupItem value="off" />
            Off
          </Label>
        </RadioGroup>
      </FieldSet>
      <FieldSet>
        <FieldLegend>Read only</FieldLegend>
        <RadioGroup defaultValue="yearly" readOnly>
          <Label className="font-normal">
            <RadioGroupItem value="monthly" />
            Monthly
          </Label>
          <Label className="font-normal">
            <RadioGroupItem value="yearly" />
            Yearly
          </Label>
        </RadioGroup>
      </FieldSet>
      <Field invalid>
        <FieldLabel>Payment</FieldLabel>
        <RadioGroup>
          <Label className="font-normal">
            <RadioGroupItem value="card" />
            Card
          </Label>
          <Label className="font-normal">
            <RadioGroupItem value="invoice" />
            Invoice
          </Label>
        </RadioGroup>
        <FieldError match>Choose how you want to pay.</FieldError>
      </Field>
    </div>
  );
}
