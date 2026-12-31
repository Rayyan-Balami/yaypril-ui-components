import { Icon } from "@/components/ui/icon";
import { Toggle } from "@/components/ui/toggle";

export function ToggleDisabledDemo() {
  return (
    <Toggle disabled>
      <Icon name="bell" />
      Notify me
    </Toggle>
  );
}
