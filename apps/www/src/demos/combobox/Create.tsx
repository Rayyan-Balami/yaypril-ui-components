"use client";

import { useState } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";

export function ComboboxCreateDemo() {
  const [labels, setLabels] = useState(["Bug", "Feature", "Design"]);
  const [value, setValue] = useState<string | null>(null);

  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel>Label</FieldLabel>
        <Combobox value={value} onValueChange={setValue}>
          <ComboboxInput placeholder="Find or create a label" />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxEmpty>No label found.</ComboboxEmpty>
              {labels.map((label) => (
                <ComboboxItem key={label} value={label}>
                  {label}
                </ComboboxItem>
              ))}
              <ComboboxCreate
                minLength={2}
                onCreate={(name) => {
                  setLabels([...labels, name]);
                  setValue(name);
                }}
              >
                {({ query }) => (
                  <>
                    <Icon name="plus" />
                    <span>Create "{query}"</span>
                  </>
                )}
              </ComboboxCreate>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  );
}
