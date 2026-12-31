import { RiLoader4Line } from "@remixicon/react";
import {
  Button as ButtonPrimitive,
  type ButtonProps as ButtonPrimitiveProps,
} from "@ui-sdk/react/button";
import type { ReactNode } from "react";
import { cn } from "@/lib/ui/utils";
import {
  type ButtonSize,
  type ButtonVariant,
  buttonVariants,
} from "./variants";

type ButtonProps = ButtonPrimitiveProps & {
  /** Visual style. Defaults to "default". */
  variant?: ButtonVariant;
  /** Height and padding. Defaults to "default". */
  size?: ButtonSize;
};

/** What a button holds. A spinner takes its place, at the same width, while an action runs. */
function ButtonContent({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="inline-flex items-center justify-[inherit] gap-[inherit] in-data-pending:opacity-0">
        {children}
      </span>
      <span className="absolute inset-0 hidden items-center justify-center in-data-pending:flex">
        <RiLoader4Line
          aria-hidden="true"
          className="animate-spin motion-reduce:animate-none"
        />
      </span>
    </>
  );
}

/** A button. It is pending while the promise its `onClick` returns runs. For a link, pass an `<a>` to `render`. */
function Button({
  variant = "default",
  size = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = (own?: string) => cn(buttonVariants({ variant, size }), own);
  return (
    <ButtonPrimitive
      {...props}
      data-variant={variant}
      data-size={size}
      // A function only when it was given one: a server component cannot pass functions on.
      className={
        typeof className === "function"
          ? (state) => classes(className(state))
          : classes(className)
      }
    >
      {typeof children === "function" ? (
        (state) => <ButtonContent>{children(state)}</ButtonContent>
      ) : (
        <ButtonContent>{children}</ButtonContent>
      )}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };
