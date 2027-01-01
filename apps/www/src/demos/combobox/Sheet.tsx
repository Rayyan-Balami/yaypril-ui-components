import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

export function ComboboxSheetDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Country</FieldLabel>
      <Combobox presentation="auto">
        <ComboboxTrigger>Choose a country</ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput variant="panel" placeholder="Search countries" />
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
