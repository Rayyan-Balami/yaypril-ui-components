import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

export function ComboboxGroupsDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Food</FieldLabel>
      <Combobox defaultValue="carrot">
        <InputGroup>
          <ComboboxInput variant="grouped" placeholder="Search food" />
          <InputGroupAddon align="inline-end">
            <ComboboxClear />
          </InputGroupAddon>
        </InputGroup>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No food found.</ComboboxEmpty>
            <ComboboxGroup>
              <ComboboxGroupLabel>Fruit</ComboboxGroupLabel>
              <ComboboxItem value="apple">Apple</ComboboxItem>
              <ComboboxItem value="banana">Banana</ComboboxItem>
            </ComboboxGroup>
            <ComboboxSeparator />
            <ComboboxGroup>
              <ComboboxGroupLabel>Vegetables</ComboboxGroupLabel>
              <ComboboxItem value="carrot">Carrot</ComboboxItem>
              <ComboboxItem value="leek">Leek</ComboboxItem>
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
