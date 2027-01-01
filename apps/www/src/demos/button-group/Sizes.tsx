import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export function ButtonGroupSizesDemo() {
  return (["sm", "default", "lg"] as const).map((size) => (
    <ButtonGroup key={size} aria-label={`History, ${size}`}>
      <Button variant="outline" size={size}>
        Undo
      </Button>
      <Button variant="outline" size={size}>
        Redo
      </Button>
    </ButtonGroup>
  ));
}
