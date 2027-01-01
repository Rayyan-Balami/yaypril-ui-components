import {
  Popover,
  PopoverArrow,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function PopoverArrowDemo() {
  return (
    <Popover>
      <PopoverTrigger>With an arrow</PopoverTrigger>
      <PopoverContent
        aria-label="With an arrow"
        className="w-52"
        sideOffset={10}
      >
        <PopoverArrow />
        The arrow points at the trigger.
      </PopoverContent>
    </Popover>
  );
}
