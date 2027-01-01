"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextareaSubmitDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new URLSearchParams(
          new FormData(event.currentTarget) as unknown as Record<
            string,
            string
          >,
        );
        setSent(`Sent: ${data.toString() || "(nothing)"}`);
      }}
      onReset={() => setSent("")}
    >
      <Field>
        <FieldLabel>Reply</FieldLabel>
        <Textarea name="reply" required submitShortcut="mod+enter" />
        <FieldError match="valueMissing">Write a reply first.</FieldError>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit" size="sm">
          Send
        </Button>
        <span className="text-sm text-muted-foreground">
          Or press Command or Control with Enter.
        </span>
      </div>
      <output
        className="empty:-mt-4 text-sm text-muted-foreground"
        aria-live="polite"
      >
        {sent}
      </output>
    </form>
  );
}
