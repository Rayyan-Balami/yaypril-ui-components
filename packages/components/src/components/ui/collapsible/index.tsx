import {
  Collapsible,
  CollapsiblePanel as CollapsiblePanelPrimitive,
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/react/collapsible";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/ui/utils";
import { collapsiblePanelClass } from "./variants";

/** The button that shows and hides the panel. */
function CollapsibleTrigger({
  variant = "secondary",
  size = "default",
  ...props
}: ComponentProps<typeof CollapsibleTriggerPrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <CollapsibleTriggerPrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** What the trigger shows and hides. With `hiddenUntilFound` the browser's search finds its text while it is closed. */
function CollapsiblePanel({
  className,
  ...props
}: ComponentProps<typeof CollapsiblePanelPrimitive> & { className?: string }) {
  return (
    <CollapsiblePanelPrimitive
      {...props}
      className={cn(collapsiblePanelClass, className)}
    />
  );
}

export { Collapsible, CollapsiblePanel, CollapsibleTrigger };
