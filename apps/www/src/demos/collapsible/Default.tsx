import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";

export function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen className="flex w-full max-w-xs flex-col">
      <CollapsibleTrigger
        variant="outline"
        className="group/trigger justify-between"
      >
        What is in the bag
        <Icon
          name="chevron-right"
          className="transition-transform group-data-open/trigger:rotate-90 motion-reduce:transition-none"
        />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <ul className="mt-2 rounded-md border px-4 py-3 text-sm text-muted-foreground">
          <li>A scarf for the dust</li>
          <li>A hat for the sun</li>
          <li>Tea, and more tea</li>
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}
