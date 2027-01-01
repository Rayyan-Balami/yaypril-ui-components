"use client";

import { announce } from "@ui-sdk/core";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useCopyToClipboard } from "@/hooks/react/use-copy-to-clipboard";

type CopyButtonProps = Omit<
  ComponentProps<typeof Button>,
  "value" | "onCopy"
> & {
  /** The text to copy, or a function that gives it when the button is pressed. */
  value: string | (() => string);
  /** What a screen reader says before copying. Defaults to "Copy", or to what you put inside. */
  label?: string;
  /** Called with the text once it is on the clipboard. */
  onCopy?: (value: string) => void;
};

/** A button that copies `value`, and has `data-copied` for a moment after. */
function CopyButton({
  value,
  label,
  onCopy,
  onClick,
  variant = "ghost",
  size = "icon-xs",
  children,
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard();

  async function copyValue() {
    const text = typeof value === "function" ? value() : value;
    // Refused, it says nothing rather than claim a copy.
    if (!(await copy(text))) return;
    announce("Copied");
    onCopy?.(text);
  }

  return (
    <Button
      aria-label={label ?? (children ? undefined : "Copy")}
      {...props}
      data-copied={copied ? "" : undefined}
      variant={variant}
      size={size}
      onClick={(event, details) => {
        void copyValue();
        return onClick?.(event, details);
      }}
    >
      {children ?? (
        <>
          <Icon name="copy" className="in-data-copied:hidden" />
          <Icon name="check" className="hidden in-data-copied:block" />
        </>
      )}
    </Button>
  );
}

export { CopyButton };
