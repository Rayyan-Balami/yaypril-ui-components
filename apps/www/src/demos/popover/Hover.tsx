import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export function PopoverHoverDemo() {
  return (
    <Popover openOnHover delay={200} closeDelay={200}>
      <PopoverTrigger variant="link">@yaypril</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Yaypril</PopoverTitle>
        <PopoverDescription>
          Rest the pointer here, or press the name.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
