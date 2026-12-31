import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionFindInPageDemo() {
  return (
    <div className="w-full max-w-md">
      <Accordion hiddenUntilFound>
        <AccordionItem value="fruit">
          <AccordionHeader>
            <AccordionTrigger>Which fruit do you stock?</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Apples, pears, mangoes and, in summer, pineapple.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="delivery">
          <AccordionHeader>
            <AccordionTrigger>When do you deliver?</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel> Every weekday morning before 10. </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
