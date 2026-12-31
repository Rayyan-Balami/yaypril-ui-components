import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="secondary">Copy link</Button>} />
      <TooltipContent>Copy the link to this page</TooltipContent>
    </Tooltip>
  );
}
