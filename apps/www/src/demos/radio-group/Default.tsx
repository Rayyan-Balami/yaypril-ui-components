import { FieldLegend, FieldSet } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function RadioGroupDemo() {
  return (
    <FieldSet>
      <FieldLegend>Plan</FieldLegend>
      <RadioGroup defaultValue="pro">
        <Label className="font-normal">
          <RadioGroupItem value="free" />
          Free
        </Label>
        <Label className="font-normal">
          <RadioGroupItem value="pro" />
          Pro
        </Label>
        <Label className="font-normal">
          <RadioGroupItem value="team" />
          Team
        </Label>
      </RadioGroup>
    </FieldSet>
  );
}
