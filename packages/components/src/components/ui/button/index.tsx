import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { spinnerTurnClass } from "@/components/ui/spinner/variants";
import { cn } from "@/lib/ui/utils";
import {
  type ButtonSize,
  type ButtonVariant,
  buttonContentClass,
  buttonSpinnerClass,
  buttonVariants,
} from "./variants";

type ButtonProps = ComponentProps<typeof ButtonPrimitive> & {
  className?: string;
  children?: ReactNode;
  /** Visual style. Defaults to "default". */
  variant?: ButtonVariant;
  /** Height and padding. Defaults to "default". */
  size?: ButtonSize;
};

/** What a button holds. A spinner takes its place, at the same width, while an action runs. */
function ButtonContent({ children }: { children: ReactNode }) {
  return (
    <>
      <span className={buttonContentClass}>{children}</span>
      <span className={buttonSpinnerClass}>
        <Icon name="spinner" className={spinnerTurnClass} />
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
  return (
    <ButtonPrimitive
      {...props}
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      <ButtonContent>{children}</ButtonContent>
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };
