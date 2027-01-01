import {
  Combobox,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup } from "@/components/ui/input-group";

export function ComboboxMaxSelectedDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Labels (up to 3)</FieldLabel>
      <Combobox multiple maxSelected={3} defaultValue={["bug", "design"]}>
        <InputGroup>
          <ComboboxChips>
            <ComboboxInput
              variant="grouped"
              placeholder="Add"
              className="flex-1"
            />
          </ComboboxChips>
        </InputGroup>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No label found.</ComboboxEmpty>
            <ComboboxItem value="bug">Bug</ComboboxItem>
            <ComboboxItem value="feature">Feature</ComboboxItem>
            <ComboboxItem value="docs">Documentation</ComboboxItem>
            <ComboboxItem value="design">Design</ComboboxItem>
            <ComboboxItem value="security">Security</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
