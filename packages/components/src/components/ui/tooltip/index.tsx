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
      className={cn(
        "w-max max-w-64 rounded-md px-3 py-1.5 text-xs",
        "origin-(--transform-origin) pointer-events-none",
        "data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:scale-96 data-ending-style:opacity-0",
        "transition-[opacity,scale] data-instant:transition-none motion-reduce:transition-none",
        className,
      )}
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
