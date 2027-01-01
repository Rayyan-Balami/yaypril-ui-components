"use client";

import { useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";

export function UseDebouncedCallbackDemo() {
  const [status, setStatus] = useState("It saves when you stop typing.");
  const save = useDebouncedCallback((text: string) => {
    // Send it to your server here.
    setStatus(`Saved ${text.length} characters, once.`);
  }, 600);

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Trip notes</FieldLabel>
      <Textarea
        placeholder="Bring a second pair of socks"
        onChange={(event) => {
          setStatus("Typing…");
          save(event.currentTarget.value);
        }}
      />
      <FieldDescription>{status}</FieldDescription>
    </Field>
  );
}
