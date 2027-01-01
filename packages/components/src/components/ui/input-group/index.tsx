import {
  InputGroup as InputGroupPrimitive,
  Input as InputPrimitive,
} from "@ui-sdk/react/input";
import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { type FieldSize, fieldSizeClass } from "@/components/ui/field/variants";
import { cn } from "@/lib/ui/utils";
import {
  type InputGroupAlign,
  inputGroupAddonAlignClass,
  inputGroupAddonClass,
  inputGroupButtonVariants,
  inputGroupClass,
  inputGroupControlClass,
  inputGroupSeparatorLineClass,
  inputGroupSeparatorTextVariants,
  inputGroupSizeClass,
  inputGroupTextareaClass,
  inputGroupTextClass,
} from "./variants";

/** Puts icons, text and buttons inside the border of a field. Pressing its text or an icon focuses the field. */
function InputGroup({
  size = "default",
  className,
  ...props
}: ComponentProps<typeof InputGroupPrimitive> & {
  className?: string;
  /** Height and padding of the group. Defaults to "default". */
  size?: FieldSize;
}) {
  return (
    <InputGroupPrimitive
      {...props}
      data-size={size}
      className={cn(
        inputGroupClass,
        fieldSizeClass[size],
        inputGroupSizeClass[size],
        className,
      )}
    />
  );
}

/** The field. In a `Field` it takes its name, its description and its error from there. */
function InputGroupInput({
  className,
  ...props
}: ComponentProps<typeof InputPrimitive> & { className?: string }) {
  return (
    <InputPrimitive
      {...props}
      className={cn(inputGroupControlClass, className)}
    />
  );
}

/** A field of several lines. */
function InputGroupTextarea({
  className,
  ...props
}: ComponentProps<typeof TextareaPrimitive> & { className?: string }) {
  return (
    <TextareaPrimitive
      {...props}
      className={cn(inputGroupTextareaClass, className)}
    />
  );
}

/** What sits on one side of the field. `align` says which. */
function InputGroupAddon({
  align = "inline-start",
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Where the addon sits around the field. Defaults to "inline-start". */
  align?: InputGroupAlign;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would break the layout beside the field.
    <div
      data-slot="input-group-addon"
      data-align={align}
      role="group"
      className={cn(
        inputGroupAddonClass,
        inputGroupAddonAlignClass[align],
        className,
      )}
      {...props}
    />
  );
}

/** A button in an addon. */
function InputGroupButton({
  variant = "ghost",
  size = "xs",
  className,
  ...props
}: ComponentProps<typeof Button>) {
  return (
    <Button
      type="button"
      {...props}
      variant={variant}
      size={size}
      className={cn(inputGroupButtonVariants({ size }), className)}
    />
  );
}

/** Text in an addon, such as a unit. */
function InputGroupText({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(inputGroupTextClass, className)}
      {...props}
    />
  );
}

/** A line between two fields. With text, such as "to", it is a cell of its own. */
function InputGroupSeparator({
  size = "default",
  className,
  children,
  ...props
}: ComponentProps<"span"> & {
  /** Matches the size of the group. Defaults to "default". */
  size?: FieldSize;
}) {
  return (
    <span
      data-slot="input-group-separator"
      data-size={size}
      aria-hidden="true"
      className={cn(
        children
          ? inputGroupSeparatorTextVariants({ size })
          : inputGroupSeparatorLineClass,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupSeparator,
  InputGroupText,
  InputGroupTextarea,
};
