import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/components/ui/combobox";

export function ComboboxLabelDemo() {
  return (
    <div className="flex w-full flex-col gap-2 max-w-xs">
      <Combobox>
        <ComboboxLabel>Plan</ComboboxLabel>
        <ComboboxInput placeholder="Search plans" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No plan found.</ComboboxEmpty>
            <ComboboxItem value="free">Free</ComboboxItem>
            <ComboboxItem value="pro">Pro</ComboboxItem>
            <ComboboxItem value="team">Team</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
