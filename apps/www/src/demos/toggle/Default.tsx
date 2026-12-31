import { Icon } from "@/components/ui/icon";
import { Toggle } from "@/components/ui/toggle";

export function ToggleDemo() {
  return (
    <Toggle aria-label="Bold">
      <Icon name="bold" />
    </Toggle>
  );
}
