import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipShortcutDemo() {
  return (
    <>
      <Tooltip shortcut="mod+s">
        <TooltipTrigger render={<Button variant="secondary">Save</Button>} />
        <TooltipContent>
          Save changes <TooltipShortcut />
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary">Search</Button>} />
        <TooltipContent>
          <span className="flex items-center gap-2">
            Search the docs <Kbd size="sm">/</Kbd>
          </span>
        </TooltipContent>
      </Tooltip>
    </>
  );
}
