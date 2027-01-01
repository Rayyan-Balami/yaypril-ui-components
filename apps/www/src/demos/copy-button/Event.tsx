"use client";

import { useState } from "react";
import { CopyButton } from "@/components/ui/copy-button";

export function CopyButtonEventDemo() {
  const [copied, setCopied] = useState("");

  return (
    <div className="flex items-center gap-2">
      <CopyButton
        value="SAVE20"
        label="Copy discount code"
        variant="outline"
        size="icon"
        onCopy={setCopied}
      />
      <output className="text-sm text-muted-foreground">
        {copied ? `Copied ${copied}` : "Nothing copied yet."}
      </output>
    </div>
  );
}
