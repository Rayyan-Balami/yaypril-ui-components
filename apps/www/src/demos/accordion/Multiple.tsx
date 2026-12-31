import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionMultipleDemo() {
  return (
    <div className="w-full max-w-md">
      <Accordion multiple defaultValue={["shipping", "returns"]}>
        <AccordionItem value="shipping">
          <AccordionHeader>
            <AccordionTrigger>Shipping</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Orders leave the warehouse within two working days.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionHeader>
            <AccordionTrigger>Returns</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Send anything back within 30 days for a full refund.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="warranty">
          <AccordionHeader>
            <AccordionTrigger>Warranty</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Two years, covering faults in materials and assembly.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
