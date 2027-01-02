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
import {
  accordionClass,
  accordionIconClass,
  accordionPanelClass,
  accordionPanelTextClass,
  accordionTriggerClass,
} from "./variants";

/** Sections that open and close. `value` and `defaultValue` are arrays, also with one item open. */
function Accordion({
  className,
  ...props
}: ComponentProps<typeof AccordionPrimitive> & { className?: string }) {
  return (
    <AccordionPrimitive {...props} className={cn(accordionClass, className)} />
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
      className={cn(accordionTriggerClass, className)}
    >
      {children}
      <Icon name="chevron-down" className={accordionIconClass} />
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
      className={cn(accordionPanelClass, className)}
    >
      <div className={accordionPanelTextClass}>{children}</div>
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
