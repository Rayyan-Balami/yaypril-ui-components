import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";

export function CollapsibleFindInPageDemo() {
  return (
    <Collapsible className="flex w-full max-w-xs flex-col">
      <CollapsibleTrigger variant="outline" className="justify-between">
        Show the small print
        <Icon name="chevron-down" className="text-muted-foreground" />
      </CollapsibleTrigger>
      <CollapsiblePanel hiddenUntilFound>
        <p className="mt-2 px-4 text-sm text-muted-foreground">
          Yaks may arrive a day late. Search this page for &quot;yaks&quot; and
          the panel opens.
        </p>
      </CollapsiblePanel>
    </Collapsible>
  );
}
