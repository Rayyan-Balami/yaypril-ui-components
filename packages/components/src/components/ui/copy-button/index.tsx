"use client";

import { announce } from "@ui-sdk/core";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/** How long the button says it has copied, in milliseconds. */
const SHOWN = 2000;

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
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    const text = typeof value === "function" ? value() : value;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // The browser refused, or the page is not on https: say nothing rather than claim a copy.
      return;
    }
    clearTimeout(timer.current);
    setCopied(true);
    announce("Copied");
    onCopy?.(text);
    timer.current = setTimeout(() => setCopied(false), SHOWN);
  }

  return (
    <Button
      aria-label={label ?? (children ? undefined : "Copy")}
      {...props}
      data-copied={copied ? "" : undefined}
      variant={variant}
      size={size}
      onClick={(event, details) => {
        void copy();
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
