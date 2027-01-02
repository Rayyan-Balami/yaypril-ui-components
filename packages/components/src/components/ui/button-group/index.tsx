import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import {
  buttonGroupClass,
  buttonGroupSeparatorClass,
  buttonGroupTextClass,
} from "./variants";

/** Which way the buttons run. */
type ButtonGroupOrientation = "horizontal" | "vertical";

/** Square corners where two controls meet, and one border between them. A popup that is open is beside its trigger, and is not one of them. */
const joinedClass: Record<ButtonGroupOrientation, string> = {
  horizontal:
    "[&>:not(:first-child,[popover],[data-slot=button-group],[data-slot=button-group-separator])]:-ms-px [&>:not(:first-child,[popover],[data-slot=button-group],[data-slot=button-group-separator])]:rounded-s-none [&>:not(:nth-last-child(1_of_:not([popover])),[popover],[data-slot=button-group],[data-slot=button-group-separator])]:rounded-e-none",
  vertical:
    "[&>:not(:first-child,[popover],[data-slot=button-group],[data-slot=button-group-separator])]:-mt-px [&>:not(:first-child,[popover],[data-slot=button-group],[data-slot=button-group-separator])]:rounded-t-none [&>:not(:nth-last-child(1_of_:not([popover])),[popover],[data-slot=button-group],[data-slot=button-group-separator])]:rounded-b-none",
};

/** A border in the fill's own colour would be a rim around a hover fill, so it goes. The focused control draws its border over its neighbours. */
const borderClass =
  "[&>:is(.border-primary,.border-brand,.border-secondary):not(:focus-visible)]:border-transparent [&>:focus-visible]:relative [&>:focus-visible]:z-1";

/** The classes of a group. */
function buttonGroupVariants(
  opts: { orientation?: ButtonGroupOrientation; className?: string } = {},
) {
  const { orientation = "horizontal" } = opts;
  return cn(
    buttonGroupClass,
    joinedClass[orientation],
    borderClass,
    opts.className,
  );
}

type ButtonGroupProps = ComponentProps<"div"> & {
  /** Which way the buttons run. Defaults to "horizontal". */
  orientation?: ButtonGroupOrientation;
};

/** Buttons, text and fields joined into one control. Name it with `aria-label`. */
function ButtonGroup({
  orientation = "horizontal",
  className,
  ...props
}: ButtonGroupProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: A fieldset would bring form behaviour and its own box.
    <div
      data-slot="button-group"
      data-orientation={orientation}
      role="group"
      className={buttonGroupVariants({ orientation, className })}
      {...props}
    />
  );
}

/** A line between buttons that have no border of their own. */
function ButtonGroupSeparator({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="button-group-separator"
      aria-hidden="true"
      className={cn(buttonGroupSeparatorClass, className)}
      {...props}
    />
  );
}

/** Fixed text joined to the controls. */
function ButtonGroupText({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="button-group-text"
      className={cn(buttonGroupTextClass, className)}
      {...props}
    />
  );
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
};
