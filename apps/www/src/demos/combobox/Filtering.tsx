import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

export function ComboboxFilteringDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Country (starts with)</FieldLabel>
      <Combobox filter="startsWith" autoHighlight>
        <ComboboxInput placeholder="Type, then press Enter" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No country found.</ComboboxEmpty>
            <ComboboxItem value="np">Nepal</ComboboxItem>
            <ComboboxItem value="in">India</ComboboxItem>
            <ComboboxItem value="lk">Sri Lanka</ComboboxItem>
            <ComboboxItem value="nz">New Zealand</ComboboxItem>
            <ComboboxItem value="au">Australia</ComboboxItem>
            <ComboboxItem value="jp">Japan</ComboboxItem>
            <ComboboxItem value="ch" keywords={["schweiz", "suisse"]}>
              Switzerland
            </ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
