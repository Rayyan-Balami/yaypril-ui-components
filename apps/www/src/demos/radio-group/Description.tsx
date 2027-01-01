import { FieldLegend, FieldSet } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function RadioGroupDescriptionDemo() {
  return (
    <FieldSet>
      <FieldLegend>Shipping</FieldLegend>
      <RadioGroup defaultValue="standard">
        <Label className="font-normal">
          <RadioGroupItem value="standard" />
          <span>
            Standard
            <span className="block text-muted-foreground">
              Arrives in 4 to 6 working days.
            </span>
          </span>
        </Label>
        <Label className="font-normal">
          <RadioGroupItem value="express" />
          <span>
            Express
            <span className="block text-muted-foreground">
              Arrives the next working day.
            </span>
          </span>
        </Label>
        <Label className="font-normal">
          <RadioGroupItem value="pickup" disabled />
          <span>
            Pick up in store
            <span className="block text-muted-foreground">
              Not available in your area yet.
            </span>
          </span>
        </Label>
      </RadioGroup>
    </FieldSet>
  );
}
