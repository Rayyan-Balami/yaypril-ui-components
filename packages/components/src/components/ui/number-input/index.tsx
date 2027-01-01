import {
  NumberInputControl as NumberInputControlPrimitive,
  NumberInputDecrement as NumberInputDecrementPrimitive,
  NumberInputGroup as NumberInputGroupPrimitive,
  NumberInputIncrement as NumberInputIncrementPrimitive,
  NumberInput as NumberInputPrimitive,
  NumberInputScrubAreaCursor as NumberInputScrubAreaCursorPrimitive,
  NumberInputScrubArea as NumberInputScrubAreaPrimitive,
} from "@ui-sdk/react/number-input";
import type { ComponentProps, ReactNode } from "react";
import { type FieldSize, fieldSizeClass } from "@/components/ui/field/variants";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import {
  numberInputButtonClass,
  numberInputClass,
  numberInputControlClass,
  numberInputGroupClass,
  numberInputScrubAreaClass,
  numberInputScrubAreaCursorClass,
} from "./variants";

/** Holds a number and its limits. `format` takes the options of `Intl.NumberFormat`. */
function NumberInput({
  className,
  ...props
}: ComponentProps<typeof NumberInputPrimitive> & { className?: string }) {
  return (
    <NumberInputPrimitive
      {...props}
      className={cn(numberInputClass, className)}
    />
  );
}

/** The box around the number and its buttons. */
function NumberInputGroup({
  size = "default",
  className,
  ...props
}: ComponentProps<typeof NumberInputGroupPrimitive> & {
  className?: string;
  /** Height of the field and its buttons. Defaults to "default". */
  size?: FieldSize;
}) {
  return (
    <NumberInputGroupPrimitive
      {...props}
      data-size={size}
      className={cn(
        numberInputGroupClass,
        fieldSizeClass[size],
        "px-0",
        className,
      )}
    />
  );
}

/** Where the number is typed. Its value, limits and name are on `NumberInput`. */
function NumberInputControl({
  className,
  ...props
}: ComponentProps<typeof NumberInputControlPrimitive> & {
  className?: string;
}) {
  return (
    <NumberInputControlPrimitive
      {...props}
      className={cn(numberInputControlClass, className)}
    />
  );
}

/** Steps down, and keeps going while held. */
function NumberInputDecrement({
  className,
  children,
  ...props
}: ComponentProps<typeof NumberInputDecrementPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <NumberInputDecrementPrimitive
      aria-label="Decrease"
      {...props}
      className={cn(numberInputButtonClass, "border-e", className)}
    >
      {children ?? <Icon name="minus" />}
    </NumberInputDecrementPrimitive>
  );
}

/** Steps up, and keeps going while held. */
function NumberInputIncrement({
  className,
  children,
  ...props
}: ComponentProps<typeof NumberInputIncrementPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <NumberInputIncrementPrimitive
      aria-label="Increase"
      {...props}
      className={cn(numberInputButtonClass, "border-s", className)}
    >
      {children ?? <Icon name="plus" />}
    </NumberInputIncrementPrimitive>
  );
}

/** Changes the number while it is dragged. Put a label or a letter in it. */
function NumberInputScrubArea({
  className,
  ...props
}: ComponentProps<typeof NumberInputScrubAreaPrimitive> & {
  className?: string;
}) {
  return (
    <NumberInputScrubAreaPrimitive
      {...props}
      className={cn(numberInputScrubAreaClass, className)}
    />
  );
}

/** Stands in for the pointer during a drag, which can go on past the edge of the screen. */
function NumberInputScrubAreaCursor({
  className,
  children,
  ...props
}: ComponentProps<typeof NumberInputScrubAreaCursorPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <NumberInputScrubAreaCursorPrimitive
      {...props}
      className={cn(numberInputScrubAreaCursorClass, className)}
    >
      {children ?? <Icon name="arrows-horizontal" />}
    </NumberInputScrubAreaCursorPrimitive>
  );
}

export {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
};
