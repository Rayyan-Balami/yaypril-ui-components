import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SwitchSizesDemo() {
  return (
    <>
      <Label className="flex items-center gap-2">
        <Switch size="sm" defaultChecked />
        Small
      </Label>
      <Label className="flex items-center gap-2">
        <Switch defaultChecked />
        Default
      </Label>
    </>
  );
}
