"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxList,
  ComboboxValueIcon,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

export function ComboboxIconsDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Appearance</FieldLabel>
      <Combobox defaultValue="light">
        <InputGroup>
          <InputGroupAddon>
            <ComboboxValueIcon />
          </InputGroupAddon>
          <ComboboxInput variant="grouped" placeholder="Choose a theme" />
        </InputGroup>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem value="light" label="Light" className="gap-2">
              {() => (
                <>
                  <ComboboxItemIcon>
                    <Icon name="sun" />
                  </ComboboxItemIcon>
                  <ComboboxItemText>Light</ComboboxItemText>
                  <ComboboxItemIndicator />
                </>
              )}
            </ComboboxItem>
            <ComboboxItem value="dark" label="Dark" className="gap-2">
              {() => (
                <>
                  <ComboboxItemIcon>
                    <Icon name="moon" />
                  </ComboboxItemIcon>
                  <ComboboxItemText>Dark</ComboboxItemText>
                  <ComboboxItemIndicator />
                </>
              )}
            </ComboboxItem>
            <ComboboxItem value="system" label="System" className="gap-2">
              {() => (
                <>
                  <ComboboxItemIcon>
                    <Icon name="terminal" />
                  </ComboboxItemIcon>
                  <ComboboxItemText>System</ComboboxItemText>
                  <ComboboxItemIndicator />
                </>
              )}
            </ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
