import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function PopoverPlacementDemo() {
  return (
    <>
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger>{side}</PopoverTrigger>
          <PopoverContent aria-label={side} className="w-44" side={side}>
            Opens on the {side}.
          </PopoverContent>
        </Popover>
      ))}
      {(["start", "center", "end"] as const).map((align) => (
        <Popover key={align}>
          <PopoverTrigger>Align {align}</PopoverTrigger>
          <PopoverContent
            aria-label={`Align ${align}`}
            className="w-56"
            align={align}
            sideOffset={16}
          >
            Aligned to the {align}, 16px away.
          </PopoverContent>
        </Popover>
      ))}
    </>
  );
}
