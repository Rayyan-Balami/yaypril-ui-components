import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipArrowDemo() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="secondary">With an arrow</Button>}
      />
      <TooltipContent sideOffset={8}>
        <TooltipArrow />
        Points at the button
      </TooltipContent>
    </Tooltip>
  );
}
