import {
  FieldControl,
  FieldDescription as FieldDescriptionPrimitive,
  FieldError as FieldErrorPrimitive,
  FieldGroup as FieldGroupPrimitive,
  FieldLabel as FieldLabelPrimitive,
  FieldLegend as FieldLegendPrimitive,
  Field as FieldPrimitive,
  FieldSet as FieldSetPrimitive,
} from "@ui-sdk/react/field";
import type { ComponentProps, ReactNode } from "react";
import { labelCursorClass } from "@/components/ui/label/variants";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/ui/utils";
import {
  type FieldOrientation,
  fieldCardClass,
  fieldClass,
  fieldContentClass,
  fieldDescriptionClass,
  fieldErrorClass,
  fieldGroupClass,
  fieldLabelClass,
  fieldLegendClass,
  fieldOrientationClass,
  fieldSeparatorClass,
  fieldTitleClass,
} from "./variants";

/** A control with its label, description and error, which it ties together. */
function Field({
  orientation = "vertical",
  className,
  ...props
}: ComponentProps<typeof FieldPrimitive> & {
  className?: string;
  /** Puts the control under its label, beside it, or beside it once the `FieldGroup` is wide enough. Defaults to "vertical". */
  orientation?: FieldOrientation;
}) {
  return (
    <FieldPrimitive
      {...props}
      data-orientation={orientation}
      className={cn(fieldClass, fieldOrientationClass[orientation], className)}
    />
  );
}

/** Names the control. Around a whole `Field` it is a card that can be pressed anywhere. */
function FieldLabel({
  className,
  ...props
}: ComponentProps<typeof FieldLabelPrimitive> & { className?: string }) {
  return (
    <FieldLabelPrimitive
      {...props}
      className={cn(
        fieldLabelClass,
        labelCursorClass,
        fieldCardClass,
        className,
      )}
    />
  );
}

/** The name of a field that is inside its `FieldLabel`, where a second label would not fit. */
function FieldTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="field-title"
      className={cn(fieldTitleClass, className)}
      {...props}
    />
  );
}

/** The label, description and error of a field whose control is beside them. */
function FieldContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn(fieldContentClass, className)}
      {...props}
    />
  );
}

/** Says more about the control. */
function FieldDescription({
  className,
  ...props
}: ComponentProps<typeof FieldDescriptionPrimitive> & { className?: string }) {
  return (
    <FieldDescriptionPrimitive
      {...props}
      className={cn(fieldDescriptionClass, className)}
    />
  );
}

/**
 * What is wrong. Without children it shows the message of the browser. `errors` takes a list from a
 * form library or a schema: the same message shows once, and several show as a list.
 */
function FieldError({
  errors,
  children,
  match,
  className,
  ...props
}: ComponentProps<typeof FieldErrorPrimitive> & {
  className?: string;
  /** The problems found by your own code. With none of them, nothing shows. */
  errors?: ({ message?: string } | undefined)[];
}) {
  const messages = [
    ...new Set(errors?.flatMap((error) => error?.message || [])),
  ];
  if (errors && !messages.length && !children) return null;
  const list =
    messages.length > 1 ? (
      <ul className="ms-4 flex list-disc flex-col gap-1">
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    ) : (
      messages[0]
    );
  return (
    <FieldErrorPrimitive
      {...props}
      match={match ?? (errors ? true : undefined)}
      className={cn(fieldErrorClass, className)}
    >
      {children ?? list}
    </FieldErrorPrimitive>
  );
}

/** Fields under each other. */
function FieldGroup({
  className,
  ...props
}: ComponentProps<typeof FieldGroupPrimitive> & { className?: string }) {
  return (
    <FieldGroupPrimitive
      {...props}
      className={cn(fieldGroupClass, className)}
    />
  );
}

/** The name of a `FieldSet`. Keep it first in there. */
function FieldLegend({
  variant = "legend",
  className,
  ...props
}: ComponentProps<typeof FieldLegendPrimitive> & {
  className?: string;
  /** "label" is as small as a FieldLabel, for a set inside another. Defaults to "legend". */
  variant?: "legend" | "label";
}) {
  return (
    <FieldLegendPrimitive
      {...props}
      data-variant={variant}
      className={cn(fieldLegendClass, className)}
    />
  );
}

/** A line between the fields of a group, around its text when it has any. */
function FieldSeparator({
  className,
  children,
  ...props
}: ComponentProps<"div"> & { children?: ReactNode }) {
  return (
    <div
      data-slot="field-separator"
      className={cn(fieldSeparatorClass, className)}
      {...props}
    >
      <Separator className="flex-1" />
      {children && (
        <>
          {children}
          <Separator decorative className="flex-1" />
        </>
      )}
    </div>
  );
}

/** Fields that belong together, with a FieldLegend that names them. */
function FieldSet({
  className,
  ...props
}: ComponentProps<typeof FieldSetPrimitive> & { className?: string }) {
  return <FieldSetPrimitive {...props} className={cn(fieldClass, className)} />;
}

export {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
};
