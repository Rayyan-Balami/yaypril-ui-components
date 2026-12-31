import { Icon } from "@/components/ui/icon";
import { Toggle, ToggleGroup } from "@/components/ui/toggle";

export function ToggleVerticalDemo() {
  return (
    <ToggleGroup
      multiple
      variant="outline"
      spacing={0}
      orientation="vertical"
      aria-label="Text formatting"
    >
      <Toggle value="bold" aria-label="Bold">
        <Icon name="bold" />
      </Toggle>
      <Toggle value="italic" aria-label="Italic">
        <Icon name="italic" />
      </Toggle>
      <Toggle value="underline" aria-label="Underline">
        <Icon name="underline" />
      </Toggle>
    </ToggleGroup>
  );
}
