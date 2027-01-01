import { Icon } from "@/components/ui/icon";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@/components/ui/menu";

export function MenuIconsDemo() {
  return (
    <Menu>
      <MenuTrigger>File</MenuTrigger>
      <MenuContent className="min-w-56">
        <MenuGroup>
          <MenuGroupLabel>File</MenuGroupLabel>
          <MenuItem value="new" shortcut="mod+n">
            <MenuItemIcon>
              <Icon name="plus" />
            </MenuItemIcon>
            New
          </MenuItem>
          <MenuItem value="copy" shortcut="mod+d">
            <MenuItemIcon>
              <Icon name="copy" />
            </MenuItemIcon>
            Duplicate
          </MenuItem>
          <MenuItem value="share">
            <MenuItemIcon>
              <Icon name="share" />
            </MenuItemIcon>
            Share
            <MenuShortcut>Soon</MenuShortcut>
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem render={<a href="/" />} value="home">
          Open the home page
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
