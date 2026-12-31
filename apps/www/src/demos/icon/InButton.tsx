import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function IconInButtonDemo() {
  return (
    <>
      <Button size="icon" variant="outline" aria-label="Copy">
        <Icon name="copy" />
      </Button>
      <Button variant="secondary">
        <Icon name="plus" data-icon="inline-start" />
        New file
      </Button>
      <Button variant="secondary">
        Continue
        <Icon name="arrow-right" data-icon="inline-end" />
      </Button>
    </>
  );
}
