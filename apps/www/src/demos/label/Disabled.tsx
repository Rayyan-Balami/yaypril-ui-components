import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function LabelDisabledDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="backups" className="peer" disabled />
      <Label htmlFor="backups">Automatic backups</Label>
    </div>
  );
}
