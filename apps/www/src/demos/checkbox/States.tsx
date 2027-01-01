import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function CheckboxStatesDemo() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Label className="font-normal">
        <Checkbox />
        Unchecked
      </Label>
      <Label className="font-normal">
        <Checkbox defaultChecked />
        Checked
      </Label>
      <Label className="font-normal">
        <Checkbox defaultChecked="indeterminate" />
        Mixed
      </Label>
      <Label className="font-normal">
        <Checkbox disabled />
        Disabled
      </Label>
      <Label className="font-normal">
        <Checkbox disabled defaultChecked />
        Disabled and checked
      </Label>
      <Label className="font-normal">
        <Checkbox readOnly defaultChecked />
        Read only
      </Label>
    </div>
  );
}
