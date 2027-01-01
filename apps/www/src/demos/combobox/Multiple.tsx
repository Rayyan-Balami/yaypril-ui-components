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

export function ComboboxMultipleDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Languages</FieldLabel>
      <Combobox multiple defaultValue={["ts", "go"]}>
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
            <ComboboxEmpty>No language found.</ComboboxEmpty>
            <ComboboxItem value="ts">TypeScript</ComboboxItem>
            <ComboboxItem value="go">Go</ComboboxItem>
            <ComboboxItem value="rust">Rust</ComboboxItem>
            <ComboboxItem value="python">Python</ComboboxItem>
            <ComboboxItem value="ruby">Ruby</ComboboxItem>
            <ComboboxItem value="swift">Swift</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
