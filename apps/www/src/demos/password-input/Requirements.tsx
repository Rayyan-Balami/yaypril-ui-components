"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import {
  PasswordInput,
  PasswordInputToggle,
} from "@/components/ui/password-input";

const rules = [
  ["At least 8 characters", /.{8}/],
  ["A number", /\d/],
  ["A capital letter", /[A-Z]/],
] as const;

export function PasswordInputRequirementsDemo() {
  const [password, setPassword] = useState("");

  return (
    <div className="w-full max-w-sm">
      <Field>
        <FieldLabel>New password</FieldLabel>
        <PasswordInput
          name="new-password"
          autoComplete="new-password"
          onValueChange={setPassword}
        >
          <PasswordInputToggle />
        </PasswordInput>
      </Field>
      <ul
        className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground"
        aria-label="What it needs"
      >
        {rules.map(([label, pattern]) => {
          const met = pattern.test(password);
          return (
            <li
              className="group flex items-center gap-2 data-met:text-foreground"
              key={label}
              data-met={met ? "" : undefined}
            >
              <Icon name="dot" className="mx-1 size-2 group-data-met:hidden" />
              <Icon name="check" className="hidden group-data-met:block" />
              {label}
              <span className="sr-only">{met ? "Done" : "Not yet"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
