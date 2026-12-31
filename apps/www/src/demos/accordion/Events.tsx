"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionEventsDemo() {
  const [open, setOpen] = useState<string[]>([]);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Accordion value={open} onValueChange={setOpen}>
        <AccordionItem value="email">
          <AccordionHeader>
            <AccordionTrigger>Email</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel> Weekly summary and security alerts. </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="push">
          <AccordionHeader>
            <AccordionTrigger>Push</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel> Mentions and replies. </AccordionPanel>
        </AccordionItem>
      </Accordion>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Open: <output>{open.join(", ") || "none"}</output>
      </p>
    </div>
  );
}
