import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function ButtonWithIconDemo() {
  return (
    <>
      {/* data-icon trims the padding on the side the icon is on. */}
      <Button variant="secondary">
        <Icon name="plus" data-icon="inline-start" />
        New
      </Button>
      <Button variant="outline">
        Next
        <Icon name="chevron-right" data-icon="inline-end" />
      </Button>
    </>
  );
}
