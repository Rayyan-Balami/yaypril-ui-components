import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";

const variants = ["default", "brand", "secondary", "outline", "ghost"] as const;

export function ComboboxVariantsDemo() {
  return (
    <>
      {variants.map((variant) => (
        <div key={variant} className="w-40">
          <Combobox>
            <ComboboxTrigger variant={variant} aria-label={`Plan, ${variant}`}>
              {variant}
            </ComboboxTrigger>
            <ComboboxContent>
              <ComboboxInput variant="panel" placeholder="Search plans" />
              <ComboboxList>
                <ComboboxItem value="free">Free</ComboboxItem>
                <ComboboxItem value="pro">Pro</ComboboxItem>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      ))}
    </>
  );
}
