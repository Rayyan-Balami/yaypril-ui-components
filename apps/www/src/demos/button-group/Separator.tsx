import { Button } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import { Icon } from "@/components/ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";

export function ButtonGroupSeparatorDemo() {
  return (
    <>
      <ButtonGroup aria-label="Save">
        <Button>Save</Button>
        <ButtonGroupSeparator className="bg-muted-foreground/40" />
        <Menu>
          <MenuTrigger
            variant="default"
            size="icon"
            aria-label="More ways to save"
          >
            <Icon name="chevron-down" />
          </MenuTrigger>
          <MenuContent align="end">
            <MenuItem value="draft">Save as draft</MenuItem>
            <MenuItem value="copy">Save a copy</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>

      <ButtonGroup orientation="vertical" aria-label="Message">
        <Button variant="secondary">Reply</Button>
        <ButtonGroupSeparator className="bg-border" />
        <Button variant="secondary">Forward</Button>
      </ButtonGroup>
    </>
  );
}
