import { FieldLegend, FieldSet } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function RadioGroupHorizontalDemo() {
  return (
    <FieldSet>
      <FieldLegend>Size</FieldLegend>
      <RadioGroup defaultValue="m" className="flex-row gap-4">
        <Label className="font-normal">
          <RadioGroupItem value="s" />
          Small
        </Label>
        <Label className="font-normal">
          <RadioGroupItem value="m" />
          Medium
        </Label>
        <Label className="font-normal">
          <RadioGroupItem value="l" />
          Large
        </Label>
      </RadioGroup>
    </FieldSet>
  );
}
