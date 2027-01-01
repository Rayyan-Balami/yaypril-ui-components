"use client";

import { useState } from "react";
import { Barcode } from "@/components/ui/barcode";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function BarcodeLiveDemo() {
  const [text, setText] = useState("Room 12");

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <Barcode value={text} showValue />
      <Field>
        <FieldLabel>Text</FieldLabel>
        <Input
          value={text}
          maxLength={16}
          onChange={(event) => setText(event.target.value)}
        />
      </Field>
    </div>
  );
}
