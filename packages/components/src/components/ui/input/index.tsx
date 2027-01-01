import {
  InputClear as InputClearPrimitive,
  Input as InputPrimitive,
} from "@ui-sdk/react/input";
import type { ComponentProps, ReactNode } from "react";
import {
  type FieldSize,
  fieldControlClass,
  fieldFocusClass,
  fieldSizeClass,
} from "@/components/ui/field/variants";
import { Icon } from "@/components/ui/icon";
import { inputGroupIconButtonClass } from "@/components/ui/input-group/variants";
import { cn } from "@/lib/ui/utils";

/** A line of text. In a `Field` it takes its name, its description and its error from there. */
function Input({
  size = "default",
  className,
  ...props
}: Omit<ComponentProps<typeof InputPrimitive>, "size"> & {
  className?: string;
  /** Height and padding of the field. Defaults to "default". */
  size?: FieldSize;
}) {
  return (
    <InputPrimitive
      {...props}
      data-size={size}
      className={cn(
        fieldControlClass,
        fieldFocusClass,
        fieldSizeClass[size],
        className,
      )}
    />
  );
}

/** Empties the field of the `InputGroup` it is in. It shows while there is text. */
function InputClear({
  className,
  children,
  ...props
}: ComponentProps<typeof InputClearPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <InputClearPrimitive
      aria-label="Clear value"
      {...props}
      className={cn(
        inputGroupIconButtonClass,
        "not-data-filled:invisible",
        className,
      )}
    >
      {children ?? <Icon name="close" />}
    </InputClearPrimitive>
  );
}

export { Input, InputClear };
