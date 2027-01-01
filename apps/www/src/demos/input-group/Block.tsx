"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";

export function InputGroupBlockDemo() {
  const [length, setLength] = useState(0);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>Release notes</FieldLabel>
        <InputGroup>
          <InputGroupTextarea defaultValue="Faster search, and a new command menu." />
          <InputGroupAddon align="block-start" className="justify-between">
            <InputGroupText>
              <Icon name="file-text" />
              notes.md
            </InputGroupText>
            <InputGroupText>Markdown</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>Comment</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            placeholder="Write a comment..."
            maxLength={280}
            onValueChange={(value) => setLength(value.length)}
          />
          <InputGroupAddon align="block-end" className="justify-between">
            <InputGroupText className="font-normal">
              {length}/280
            </InputGroupText>
            <InputGroupButton variant="default">Post</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
}
