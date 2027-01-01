import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Icon } from "@/components/ui/icon";

export function ButtonGroupVerticalDemo() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <Icon name="plus" />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <Icon name="minus" />
      </Button>
    </ButtonGroup>
  );
}
