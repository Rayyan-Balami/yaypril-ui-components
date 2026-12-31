import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipSidesDemo() {
  return (
    <>
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger
            render={<Button variant="secondary">{side}</Button>}
          />
          <TooltipContent side={side}>On the {side}</TooltipContent>
        </Tooltip>
      ))}
      {(["start", "end"] as const).map((align) => (
        <Tooltip key={align}>
          <TooltipTrigger
            render={<Button variant="secondary">Align {align}</Button>}
          />
          <TooltipContent side="bottom" align={align} sideOffset={12}>
            {align}, 12px away
          </TooltipContent>
        </Tooltip>
      ))}
    </>
  );
}
