import {
  Combobox,
  ComboboxArrow,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

export function ComboboxArrowDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Plan</FieldLabel>
      <Combobox>
        <ComboboxTrigger>Choose a plan</ComboboxTrigger>
        <ComboboxContent side="top" align="center" sideOffset={10}>
          <ComboboxArrow />
          <ComboboxInput variant="panel" placeholder="Search plans" />
          <ComboboxList>
            <ComboboxItem value="free">Free</ComboboxItem>
            <ComboboxItem value="pro">Pro</ComboboxItem>
            <ComboboxItem value="team">Team</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
