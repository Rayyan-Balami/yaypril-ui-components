import {
  AccordionHeader as AccordionHeaderPrimitive,
  AccordionItem as AccordionItemPrimitive,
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
  accordionItemClass,
  accordionPanelClass,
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
      <Icon name="caret-down" className={accordionIconClass} />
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
      <div className="pb-4 [&_p:not(:last-child)]:mb-4">{children}</div>
    </AccordionPanelPrimitive>
  );
}

/** One header and its panel. */
function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof AccordionItemPrimitive> & { className?: string }) {
  return (
    <AccordionItemPrimitive
      {...props}
      className={cn(accordionItemClass, className)}
    />
  );
}

export {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
};
