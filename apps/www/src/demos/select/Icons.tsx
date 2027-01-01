"use client";

import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIcon,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectTrigger,
  SelectValue,
  SelectValueIcon,
} from "@/components/ui/select";

const themes = [
  { value: "system", label: "System", icon: "monitor" },
  { value: "light", label: "Light", icon: "sun" },
  { value: "dark", label: "Dark", icon: "moon" },
] as const;

export function SelectIconsDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Theme</FieldLabel>
      <Select defaultValue="system">
        <SelectTrigger>
          <span className="flex min-w-0 items-center gap-2">
            <SelectValueIcon />
            <SelectValue />
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectList>
            {themes.map(({ value, label, icon }) => (
              <SelectItem
                key={value}
                value={value}
                label={label}
                className="gap-2"
              >
                {() => (
                  <>
                    <SelectItemIcon>
                      <Icon name={icon} />
                    </SelectItemIcon>
                    <SelectItemText>{label}</SelectItemText>
                    <SelectItemIndicator />
                  </>
                )}
              </SelectItem>
            ))}
          </SelectList>
        </SelectContent>
      </Select>
    </Field>
  );
}
