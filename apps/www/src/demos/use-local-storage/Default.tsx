"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useLocalStorage } from "@/hooks/use-local-storage";

export function UseLocalStorageDemo() {
  const [name, setName, reset] = useLocalStorage("demo-name", "");

  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-3">
      <Field className="w-full">
        <FieldLabel>Trail name</FieldLabel>
        <Input
          placeholder="Slow Yak"
          value={name}
          onChange={(event) => setName(event.currentTarget.value)}
        />
        <FieldDescription>Reload the page: it is still here.</FieldDescription>
      </Field>
      <Button variant="outline" size="sm" onClick={reset}>
        Forget it
      </Button>
    </div>
  );
}
