import {
  Combobox,
  ComboboxChips,
  ComboboxChipsOverflow,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup } from "@/components/ui/input-group";

export function ComboboxChipsOverflowDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Countries</FieldLabel>
      <Combobox multiple defaultValue={["np", "in", "lk", "nz", "au"]}>
        <InputGroup>
          <ComboboxChips className="flex-nowrap">
            <ComboboxChipsOverflow />
            <ComboboxInput
              variant="grouped"
              placeholder="Add"
              className="flex-1"
            />
          </ComboboxChips>
        </InputGroup>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No country found.</ComboboxEmpty>
            <ComboboxItem value="np">Nepal</ComboboxItem>
            <ComboboxItem value="in">India</ComboboxItem>
            <ComboboxItem value="lk">Sri Lanka</ComboboxItem>
            <ComboboxItem value="nz">New Zealand</ComboboxItem>
            <ComboboxItem value="au">Australia</ComboboxItem>
            <ComboboxItem value="jp">Japan</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
