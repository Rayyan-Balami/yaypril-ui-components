import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionAlwaysOpenDemo() {
  return (
    <div className="w-full max-w-md">
      <Accordion collapsible={false} defaultValue={["monthly"]}>
        <AccordionItem value="monthly">
          <AccordionHeader>
            <AccordionTrigger>Monthly</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel> Billed every month. </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="yearly">
          <AccordionHeader>
            <AccordionTrigger>Yearly</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel> Billed once a year. </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
