import { Icon } from "@/components/ui/icon";
import { Toggle } from "@/components/ui/toggle";

export function ToggleSizesDemo() {
  return (
    <>
      <Toggle size="xs" variant="outline" aria-label="Italic, xs">
        <Icon name="italic" />
      </Toggle>
      <Toggle size="sm" variant="outline" aria-label="Italic, sm">
        <Icon name="italic" />
      </Toggle>
      <Toggle size="default" variant="outline" aria-label="Italic, default">
        <Icon name="italic" />
      </Toggle>
      <Toggle size="lg" variant="outline" aria-label="Italic, lg">
        <Icon name="italic" />
      </Toggle>
    </>
  );
}
