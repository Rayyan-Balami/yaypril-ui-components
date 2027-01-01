import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export function PopoverSheetDemo() {
  return (
    <Popover presentation="sheet">
      <PopoverTrigger>Open as a sheet</PopoverTrigger>
      <PopoverContent className="w-full max-w-none">
        <PopoverTitle>Filters</PopoverTitle>
        <PopoverDescription>
          Swipe down on a touch screen to close it.
        </PopoverDescription>
        <PopoverClose variant="default">Done</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
