import {
  TooltipArrow as TooltipArrowPrimitive,
  TooltipContent as TooltipContentPrimitive,
  Tooltip as TooltipPrimitive,
  TooltipShortcut as TooltipShortcutPrimitive,
  TooltipTrigger,
} from "@ui-sdk/react/tooltip";
import type { ComponentProps } from "react";
import { popupArrowClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import { tooltipContentClass } from "./variants";

/** A hint about a control. It opens at once: `delay` makes it wait. */
function Tooltip(props: ComponentProps<typeof TooltipPrimitive>) {
  return <TooltipPrimitive delay={0} {...props} />;
}

/** The hint. `side` says where it opens, above by default. */
function TooltipContent({
  className,
  ...props
}: ComponentProps<typeof TooltipContentPrimitive> & { className?: string }) {
  return (
    <TooltipContentPrimitive
      side="top"
      align="center"
      {...props}
      className={cn(tooltipContentClass, className)}
    />
  );
}

/** Points at the control. Put it in the content. */
function TooltipArrow({
  className,
  ...props
}: ComponentProps<typeof TooltipArrowPrimitive> & { className?: string }) {
  return (
    <TooltipArrowPrimitive
      {...props}
      className={cn(
        popupArrowClass,
        "border-foreground bg-foreground",
        className,
      )}
    />
  );
}

/** The keys that do the same. */
function TooltipShortcut({
  className,
  ...props
}: ComponentProps<typeof TooltipShortcutPrimitive> & { className?: string }) {
  return (
    <TooltipShortcutPrimitive
      {...props}
      className={cn("ms-1.5 opacity-70", className)}
    />
  );
}

export {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
};
