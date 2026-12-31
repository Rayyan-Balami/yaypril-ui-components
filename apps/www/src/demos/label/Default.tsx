import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LabelDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Label htmlFor="label-default-name">Display name</Label>
      <Input id="label-default-name" name="display-name" />
    </div>
  );
}
