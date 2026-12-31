import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function ButtonSizesDemo() {
  return (
    <>
      <Button size="xs" variant="secondary">
        Extra small
      </Button>
      <Button size="sm" variant="secondary">
        Small
      </Button>
      <Button variant="secondary">Default</Button>
      <Button size="lg" variant="secondary">
        Large
      </Button>
      <Button size="icon" variant="secondary" aria-label="Add">
        <Icon name="plus" />
      </Button>
      <Button size="icon-sm" variant="secondary" aria-label="Add">
        <Icon name="plus" />
      </Button>
    </>
  );
}
