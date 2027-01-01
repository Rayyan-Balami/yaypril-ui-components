import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";

export function LabelControlsDemo() {
  return (
    <div className="flex flex-col items-start gap-6">
      <div className="flex items-center gap-3">
        <Switch id="label-controls-updates" />
        <Label htmlFor="label-controls-updates">Email me product updates</Label>
      </div>
      <div className="flex flex-col gap-3">
        <Label htmlFor="label-controls-speed">Shipping speed</Label>
        <RadioGroup id="label-controls-speed" defaultValue="standard">
          <Label>
            <RadioGroupItem value="standard" />
            Standard
          </Label>
          <Label>
            <RadioGroupItem value="express" />
            Express
          </Label>
        </RadioGroup>
      </div>
    </div>
  );
}
