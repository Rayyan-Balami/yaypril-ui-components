import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipDelayDemo() {
  return (
    <>
      <Tooltip delay={300}>
        <TooltipTrigger render={<Button variant="secondary">Short</Button>} />
        <TooltipContent>Opens after a third of a second</TooltipContent>
      </Tooltip>
      <Tooltip delay={1000}>
        <TooltipTrigger render={<Button variant="secondary">Long</Button>} />
        <TooltipContent>Opens after one second</TooltipContent>
      </Tooltip>
    </>
  );
}
