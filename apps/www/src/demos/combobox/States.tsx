import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

export function ComboboxStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Field disabled>
        <FieldLabel>Disabled</FieldLabel>
        <Combobox disabled defaultValue="pro">
          <ComboboxInput />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxItem value="free">Free</ComboboxItem>
              <ComboboxItem value="pro">Pro</ComboboxItem>
              <ComboboxItem value="team">Team</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <Field>
        <FieldLabel>Read only</FieldLabel>
        <Combobox readOnly defaultValue="pro">
          <ComboboxInput />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxItem value="free">Free</ComboboxItem>
              <ComboboxItem value="pro">Pro</ComboboxItem>
              <ComboboxItem value="team">Team</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <Field invalid>
        <FieldLabel>Billing country</FieldLabel>
        <Combobox>
          <ComboboxTrigger>Choose a country</ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput variant="panel" placeholder="Search countries" />
            <ComboboxList>
              <ComboboxItem value="np">Nepal</ComboboxItem>
              <ComboboxItem value="in">India</ComboboxItem>
              <ComboboxItem value="lk">Sri Lanka</ComboboxItem>
              <ComboboxItem value="nz">New Zealand</ComboboxItem>
              <ComboboxItem value="au">Australia</ComboboxItem>
              <ComboboxItem value="jp">Japan</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldDescription>Used for invoices.</FieldDescription>
        <FieldError match>Choose a billing country.</FieldError>
      </Field>
    </div>
  );
}
