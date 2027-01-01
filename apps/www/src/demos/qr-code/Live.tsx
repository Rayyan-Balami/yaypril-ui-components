"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { QrCode } from "@/components/ui/qr-code";

export function QrCodeLiveDemo() {
  const [text, setText] = useState("https://example.com");

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <QrCode value={text} aria-label="QR code for what you typed" />
      <Field>
        <FieldLabel>Link or text</FieldLabel>
        <Input value={text} onChange={(event) => setText(event.target.value)} />
      </Field>
    </div>
  );
}
