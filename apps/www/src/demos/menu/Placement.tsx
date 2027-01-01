import {
  Menu,
  MenuArrow,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/components/ui/menu";

export function MenuPlacementDemo() {
  return (
    <>
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Menu key={side}>
          <MenuTrigger>{side}</MenuTrigger>
          <MenuContent side={side}>
            <MenuItem value={side}>Opens on the {side}</MenuItem>
          </MenuContent>
        </Menu>
      ))}
      <Menu>
        <MenuTrigger>Arrow, aligned end</MenuTrigger>
        <MenuContent align="end" sideOffset={10}>
          <MenuArrow />
          <MenuItem value="rename">Rename</MenuItem>
          <MenuItem value="share">Share</MenuItem>
        </MenuContent>
      </Menu>
    </>
  );
}
