import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";

export function ComboboxSizesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <Combobox>
            <ComboboxInput
              size={size}
              aria-label={`Input, ${size}`}
              placeholder={`Input, ${size}`}
            />
            <ComboboxContent>
              <ComboboxList>
                <ComboboxItem value="free">Free</ComboboxItem>
                <ComboboxItem value="pro">Pro</ComboboxItem>
                <ComboboxItem value="team">Team</ComboboxItem>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <Combobox>
            <ComboboxTrigger size={size} aria-label={`Trigger, ${size}`}>
              Trigger, {size}
            </ComboboxTrigger>
            <ComboboxContent>
              <ComboboxInput variant="panel" placeholder="Search plans" />
              <ComboboxList>
                <ComboboxItem value="free">Free</ComboboxItem>
                <ComboboxItem value="pro">Pro</ComboboxItem>
                <ComboboxItem value="team">Team</ComboboxItem>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      ))}
    </div>
  );
}
