import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";

export function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuContent>
        <MenuItem value="edit">Edit</MenuItem>
        <MenuItem value="duplicate">Duplicate</MenuItem>
        <MenuItem value="archive" disabled>
          Archive
        </MenuItem>
        <MenuSeparator />
        <MenuItem value="delete" variant="destructive">
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
