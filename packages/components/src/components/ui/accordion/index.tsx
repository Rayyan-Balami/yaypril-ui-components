import {
  AccordionHeader as AccordionHeaderPrimitive,
  AccordionItem,
  AccordionPanel as AccordionPanelPrimitive,
  Accordion as AccordionPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
} from "@ui-sdk/react/accordion";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";

/** Sections that open and close. `value` and `defaultValue` are arrays, also with one item open. */
function Accordion({
  className,
  ...props
}: ComponentProps<typeof AccordionPrimitive> & { className?: string }) {
  return (
    <AccordionPrimitive {...props} className={cn("max-w-none", className)} />
  );
}

/** The heading around a trigger, an `h3`. For another level pass it to `render`, such as `<h2 />`. */
function AccordionHeader({
  className,
  ...props
}: ComponentProps<typeof AccordionHeaderPrimitive> & { className?: string }) {
  return (
    <AccordionHeaderPrimitive {...props} className={cn("flex", className)} />
  );
}

/** The button that opens and closes its item. */
function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionTriggerPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <AccordionTriggerPrimitive
      {...props}
      className={cn("group/accordion", className)}
    >
      {children}
      <Icon
        name="caret-down"
        className="size-4 shrink-0 text-muted-foreground transition-transform group-data-open/accordion:rotate-180 motion-reduce:transition-none"
      />
    </AccordionTriggerPrimitive>
  );
}

/** What an item shows while it is open. */
function AccordionPanel({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPanelPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <AccordionPanelPrimitive
      {...props}
      className={cn(
        "overflow-hidden pb-0",
        "h-(--accordion-panel-height) data-starting-style:h-0 data-ending-style:h-0",
        "transition-[height] motion-reduce:transition-none",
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
