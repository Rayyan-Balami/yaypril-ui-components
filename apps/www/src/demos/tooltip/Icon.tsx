import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipIconDemo() {
  return (
    <>
      <Tooltip type="label">
        <TooltipTrigger
          render={
            <Button variant="secondary" size="icon" aria-label="New file">
              <Icon name="plus" />
            </Button>
          }
        />
        <TooltipContent>New file</TooltipContent>
      </Tooltip>
      <Tooltip toggleable>
        <TooltipTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="About billing">
              <Icon name="info" />
            </Button>
          }
        />
        <TooltipContent>Billed on the first of each month</TooltipContent>
      </Tooltip>
    </>
  );
}
