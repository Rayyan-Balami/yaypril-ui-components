import {
  Accordion,
  AccordionHeader as AccordionHeaderPrimitive,
  type AccordionHeaderProps,
  AccordionItem,
  AccordionPanel as AccordionPanelPrimitive,
  type AccordionPanelProps,
  AccordionTrigger as AccordionTriggerPrimitive,
  type AccordionTriggerProps,
} from "@ui-sdk/react/accordion";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";

/** The heading around a trigger, an `h3`. For another level pass it to `render`, such as `<h2 />`. */
function AccordionHeader({
  className,
  ...props
}: AccordionHeaderProps & { className?: string }) {
  return (
    <AccordionHeaderPrimitive {...props} className={cn("flex", className)} />
  );
}

/** The button that opens and closes its item. */
function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionTriggerProps & { className?: string; children?: ReactNode }) {
  return (
    <AccordionTriggerPrimitive
      {...props}
      className={cn("group/accordion", className)}
    >
      {children}
      <Icon
        name="caret-down"
        className="size-4 shrink-0 text-muted-foreground transition-transform duration-(--duration-ui) group-data-open/accordion:rotate-180 motion-reduce:transition-none"
      />
    </AccordionTriggerPrimitive>
  );
}

/** What an item shows while it is open. */
function AccordionPanel({
  className,
  children,
  ...props
}: AccordionPanelProps & { className?: string; children?: ReactNode }) {
  return (
    <AccordionPanelPrimitive
      {...props}
      className={cn(
        "overflow-hidden pb-0",
        "h-(--accordion-panel-height) data-starting-style:h-0 data-ending-style:h-0",
        "transition-[height] duration-(--duration-in) ease-[var(--ease-in)] motion-reduce:transition-none",
        className,
      )}
    >
      <div className="pb-4 [&_p:not(:last-child)]:mb-4">{children}</div>
    </AccordionPanelPrimitive>
  );
}

export {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
};
