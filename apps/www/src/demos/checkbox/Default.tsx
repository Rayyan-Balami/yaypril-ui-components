import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function CheckboxDemo() {
  return (
    <Label className="font-normal">
      <Checkbox defaultChecked />
      Remember me on this device
    </Label>
  );
}
