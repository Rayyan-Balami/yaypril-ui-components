"use client";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useSessionStorage } from "@/hooks/use-session-storage";

export function UseSessionStorageDemo() {
  const [draft, setDraft] = useSessionStorage("draft", "");
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Draft, kept until you close the tab</FieldLabel>
      <Input
        placeholder="Write something"
        value={draft}
        onChange={(event) => setDraft(event.currentTarget.value)}
      />
    </Field>
  );
}
