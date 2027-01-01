import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SwitchDemo() {
  return (
    <Label className="font-normal">
      <Switch defaultChecked />
      Email notifications
    </Label>
  );
}
