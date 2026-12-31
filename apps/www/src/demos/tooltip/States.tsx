import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipStatesDemo() {
  return (
    <>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="secondary"
              aria-disabled="true"
              className="opacity-40"
            >
              Publish
            </Button>
          }
        />
        <TooltipContent>Add a title first</TooltipContent>
      </Tooltip>
      <Tooltip closeOnPress={false}>
        <TooltipTrigger
          render={<Button variant="secondary">Keep open</Button>}
        />
        <TooltipContent>Stays open when pressed</TooltipContent>
      </Tooltip>
      <Tooltip disabled>
        <TooltipTrigger
          render={<Button variant="secondary">No tooltip</Button>}
        />
        <TooltipContent>Never shown</TooltipContent>
      </Tooltip>
    </>
  );
}
