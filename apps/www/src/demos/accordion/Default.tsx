import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionDemo() {
  return (
    <div className="w-full max-w-md">
      <Accordion defaultValue={["framework"]}>
        <AccordionItem value="framework">
          <AccordionHeader render={<h2 />}>
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Yes. It works with a keyboard and with a screen reader.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="styles">
          <AccordionHeader render={<h2 />}>
            <AccordionTrigger>Can I change the styles?</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            The code is copied into your project, so edit the classes freely.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="license">
          <AccordionHeader render={<h2 />}>
            <AccordionTrigger>What is the license?</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            MIT. Use it in personal and commercial projects.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
