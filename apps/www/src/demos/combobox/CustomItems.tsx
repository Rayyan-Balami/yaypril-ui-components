"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";

export function ComboboxCustomItemsDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Assignee</FieldLabel>
      <Combobox>
        <ComboboxInput placeholder="Name or username" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>Nobody found.</ComboboxEmpty>
            <ComboboxItem
              value="ines"
              label="Ines Moreau"
              keywords={["ines", "imoreau"]}
              className="gap-3"
            >
              {() => (
                <>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <ComboboxItemText>Ines Moreau</ComboboxItemText>
                    <span className="text-xs text-muted-foreground">
                      Design
                    </span>
                  </span>
                  <ComboboxItemIndicator>
                    <Icon name="dot" />
                  </ComboboxItemIndicator>
                </>
              )}
            </ComboboxItem>
            <ComboboxItem
              value="kofi"
              label="Kofi Mensah"
              keywords={["kofi", "kmensah"]}
              className="gap-3"
            >
              {() => (
                <>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <ComboboxItemText>Kofi Mensah</ComboboxItemText>
                    <span className="text-xs text-muted-foreground">
                      Engineering
                    </span>
                  </span>
                  <ComboboxItemIndicator>
                    <Icon name="dot" />
                  </ComboboxItemIndicator>
                </>
              )}
            </ComboboxItem>
            <ComboboxItem
              value="hollis"
              label="Hollis Grant"
              keywords={["hollis", "hgrant"]}
              className="gap-3"
            >
              {() => (
                <>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <ComboboxItemText>Hollis Grant</ComboboxItemText>
                    <span className="text-xs text-muted-foreground">
                      Support
                    </span>
                  </span>
                  <ComboboxItemIndicator>
                    <Icon name="dot" />
                  </ComboboxItemIndicator>
                </>
              )}
            </ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
