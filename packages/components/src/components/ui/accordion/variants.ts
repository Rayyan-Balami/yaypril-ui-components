import { touchTargetClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** Classes for Accordion. */
export const accordionClass = "w-full";

/** Classes for AccordionTrigger. */
export const accordionTriggerClass = cn(
  touchTargetClass,
  "group/accordion flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 text-start text-sm/normal font-medium text-foreground",
  "rounded-md outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-40",
);

/** Classes for AccordionPanel. */
export const accordionPanelClass =
  "overflow-hidden text-sm/normal text-muted-foreground [--panel-height:var(--accordion-panel-height)] h-(--panel-height) motion-safe:data-open:animate-panel-open motion-safe:data-closed:animate-panel-close";

/** The chevron of AccordionTrigger, which turns while the item is open. */
export const accordionIconClass =
  "size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-data-open/accordion:rotate-180 motion-reduce:transition-none";

/** What is in AccordionPanel. */
export const accordionPanelTextClass = "pb-4 [&_p:not(:last-child)]:mb-4";
