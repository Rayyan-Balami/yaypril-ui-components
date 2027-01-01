"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/ui/utils";
import { followKey } from "./keys";
import { type KbdSize, kbdGroupClass, kbdVariants } from "./variants";

type KbdProps = ComponentProps<"kbd"> & {
  /** Height and text size. Defaults to "default". */
  size?: KbdSize;
  /** Lights the key up while it is held on the keyboard. Reads the key from the text, or takes its name, such as "Escape". */
  listen?: boolean | string;
  /** What a screen reader says instead of the symbol, such as "Command" for ⌘. */
  "aria-label"?: string;
};

/** One key. */
function Kbd({
  size = "default",
  listen = false,
  "aria-label": ariaLabel,
  className,
  children,
  ...props
}: KbdProps) {
  const cap = useRef<HTMLSpanElement>(null);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const key = listen === true ? cap.current?.textContent.trim() : listen;
    if (key) return followKey(key, setPressed);
  }, [listen]);

  return (
    <kbd
      data-slot="kbd"
      data-size={size}
      data-pressed={pressed ? "" : undefined}
      className={cn(kbdVariants({ size }), className)}
      {...props}
    >
      <span ref={cap} aria-hidden={ariaLabel ? true : undefined}>
        {children}
      </span>
      {ariaLabel && <span className="sr-only">{ariaLabel}</span>}
    </kbd>
  );
}

/** Keys pressed together. */
function KbdGroup({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn(kbdGroupClass, className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
