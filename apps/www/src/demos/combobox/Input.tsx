import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

export function ComboboxInputDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Framework</FieldLabel>
      <Combobox>
        <ComboboxInput placeholder="Search frameworks" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxItem value="astro">Astro</ComboboxItem>
            <ComboboxItem value="next">Next.js</ComboboxItem>
            <ComboboxItem value="remix">Remix</ComboboxItem>
            <ComboboxItem value="sveltekit">SvelteKit</ComboboxItem>
            <ComboboxItem value="nuxt" disabled>
              Nuxt
            </ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
