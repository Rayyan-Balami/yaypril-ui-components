import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SwitchStatesDemo() {
  return (
    <div className="flex flex-col items-start gap-4">
      <Label className="font-normal">
        <Switch />
        Off
      </Label>
      <Label className="font-normal">
        <Switch defaultChecked />
        On
      </Label>
      <Label className="font-normal">
        <Switch disabled />
        Disabled
      </Label>
      <Label className="font-normal">
        <Switch disabled defaultChecked />
        Disabled and on
      </Label>
      <Label className="font-normal">
        <Switch readOnly defaultChecked />
        Read only
      </Label>
    </div>
  );
}
