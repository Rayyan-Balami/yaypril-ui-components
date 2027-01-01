import {
  Collapsible,
  CollapsiblePanel as CollapsiblePanelPrimitive,
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/react/collapsible";
import type { ComponentProps } from "react";
import { type Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/ui/utils";
import { collapsiblePanelClass } from "./variants";

/** The button that shows and hides the panel. */
function CollapsibleTrigger({
  variant = "secondary",
  size = "default",
  className,
  ...props
}: ComponentProps<typeof CollapsibleTriggerPrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size"> & {
    className?: string;
  }) {
  return (
    <CollapsibleTriggerPrimitive
      {...props}
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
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
