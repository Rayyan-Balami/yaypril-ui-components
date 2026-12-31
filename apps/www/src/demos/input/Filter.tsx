"use client";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function InputFilterDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Username</FieldLabel>
      <Input
        name="username"
        onValueChange={(value, details) => {
          if (!/^[a-z\d]*$/.test(value)) details.cancel();
        }}
        autoCapitalize="none"
        autoComplete="off"
        data-demo="input-filter"
      />
      <FieldDescription>Small letters and numbers only.</FieldDescription>
    </Field>
  );
}
