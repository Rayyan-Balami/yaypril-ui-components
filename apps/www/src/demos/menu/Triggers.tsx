import { Icon } from "@/components/ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const variants = [
  ["default", "Default"],
  ["brand", "Brand"],
  ["secondary", "Secondary"],
  ["secondary-outline", "Secondary outline"],
  ["outline", "Outline"],
  ["card", "Card"],
  ["link", "Link"],
  ["ghost", "Ghost"],
  ["ghost-strong", "Ghost strong"],
  ["destructive", "Destructive"],
] as const;

export function MenuTriggersDemo() {
  return (
    <>
      {variants.map(([variant, label]) => (
        <Menu key={variant}>
          <MenuTrigger variant={variant}>{label}</MenuTrigger>
          <MenuContent>
            <MenuItem value={variant}>{label}</MenuItem>
          </MenuContent>
        </Menu>
      ))}
      <Menu>
        <Tooltip>
          <TooltipTrigger
            render={<MenuTrigger size="icon" aria-label="More" />}
          >
            <Icon name="dots-three" />
          </TooltipTrigger>
          <TooltipContent>More options</TooltipContent>
        </Tooltip>
        <MenuContent align="end">
          <MenuItem value="rename">Rename</MenuItem>
          <MenuItem value="share">Share</MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger disabled>Disabled</MenuTrigger>
        <MenuContent>
          <MenuItem value="none">Never opens</MenuItem>
        </MenuContent>
      </Menu>
    </>
  );
}
