import {
  Menu,
  MenuContent,
  MenuContextTrigger,
  MenuItem,
} from "@/components/ui/menu";

export function MenuContextDemo() {
  return (
    <Menu>
      <MenuContextTrigger
        tabIndex={0}
        className="flex h-32 w-full max-w-sm items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground select-none"
      >
        Right-click or long-press here
      </MenuContextTrigger>
      <MenuContent>
        <MenuItem value="back">Back</MenuItem>
        <MenuItem value="forward" disabled>
          Forward
        </MenuItem>
        <MenuItem value="reload">Reload</MenuItem>
      </MenuContent>
    </Menu>
  );
}
