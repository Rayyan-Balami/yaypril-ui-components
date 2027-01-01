import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export function PopoverShortcutDemo() {
  return (
    <Popover>
      <PopoverTrigger shortcut="mod+i">
        Info
        <PopoverShortcut />
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>About this file</PopoverTitle>
          <PopoverDescription>Edited today.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  );
}
