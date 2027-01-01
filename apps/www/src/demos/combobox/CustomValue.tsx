import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

export function ComboboxCustomValueDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Job title</FieldLabel>
      <Combobox allowCustomValue>
        <ComboboxInput placeholder="Type any title" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>Press Enter to use what you typed.</ComboboxEmpty>
            <ComboboxItem value="Designer">Designer</ComboboxItem>
            <ComboboxItem value="Engineer">Engineer</ComboboxItem>
            <ComboboxItem value="Researcher">Researcher</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
