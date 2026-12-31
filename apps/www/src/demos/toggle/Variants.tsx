import { Icon } from "@/components/ui/icon";
import { Toggle } from "@/components/ui/toggle";

export function ToggleVariantsDemo() {
  return (
    <>
      <Toggle defaultPressed>
        <Icon name="bell" />
        Notify me
      </Toggle>
      <Toggle variant="outline">
        <Icon name="bell" />
        Notify me
      </Toggle>
    </>
  );
}
