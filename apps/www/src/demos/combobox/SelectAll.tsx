import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSelectAll,
  ComboboxSeparator,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";

export function ComboboxSelectAllDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Regions</FieldLabel>
      <Combobox multiple defaultValue={["us", "eu"]}>
        <ComboboxTrigger>Choose regions</ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput variant="panel" placeholder="Search regions" />
          <ComboboxList>
            <ComboboxSelectAll className="justify-between gap-3">
              Select all
              <Icon name="check" className="not-in-data-checked:invisible" />
            </ComboboxSelectAll>
            <ComboboxSeparator />
            <ComboboxItem value="us">United States</ComboboxItem>
            <ComboboxItem value="eu">Europe</ComboboxItem>
            <ComboboxItem value="asia">Asia Pacific</ComboboxItem>
            <ComboboxItem value="africa">Africa</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
