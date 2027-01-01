import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Icon } from "@/components/ui/icon";

export function ButtonGroupNestedDemo() {
  return (
    <ButtonGroup aria-label="Pages">
      <ButtonGroup aria-label="Page">
        <Button variant="outline">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">3</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Previous and next">
        <Button variant="outline" size="icon" aria-label="Previous">
          <Icon name="arrow-left" className="rtl:-scale-x-100" />
        </Button>
        <Button variant="outline" size="icon" aria-label="Next">
          <Icon name="arrow-right" className="rtl:-scale-x-100" />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  );
}
