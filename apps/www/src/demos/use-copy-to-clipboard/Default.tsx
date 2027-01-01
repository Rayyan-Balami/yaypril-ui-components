"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export function UseCopyToClipboardDemo() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <Button variant="outline" onClick={() => void copy("YAK-20")}>
      <Icon name={copied ? "check" : "copy"} data-icon="inline-start" />
      {copied ? "Copied, enjoy the trek" : "Copy the code YAK-20"}
    </Button>
  );
}
