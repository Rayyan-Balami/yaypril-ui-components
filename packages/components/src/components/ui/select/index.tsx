"use client";

import {
  SelectArrow as SelectArrowPrimitive,
  SelectClear as SelectClearPrimitive,
  SelectContent as SelectContentPrimitive,
  SelectEmpty as SelectEmptyPrimitive,
  SelectGroupLabel as SelectGroupLabelPrimitive,
  SelectGroup as SelectGroupPrimitive,
  SelectInput as SelectInputPrimitive,
  SelectItemIcon as SelectItemIconPrimitive,
  SelectItemIndicator as SelectItemIndicatorPrimitive,
  SelectItem as SelectItemPrimitive,
  SelectItemText as SelectItemTextPrimitive,
  SelectLabel as SelectLabelPrimitive,
  SelectList as SelectListPrimitive,
  Select as SelectPrimitive,
  SelectScrollDownArrow as SelectScrollDownArrowPrimitive,
  SelectScrollUpArrow as SelectScrollUpArrowPrimitive,
  SelectSelectAll as SelectSelectAllPrimitive,
  SelectSeparator as SelectSeparatorPrimitive,
  SelectStatus as SelectStatusPrimitive,
  SelectTrigger as SelectTriggerPrimitive,
  SelectValueIcon as SelectValueIconPrimitive,
  SelectValue as SelectValuePrimitive,
} from "@ui-sdk/react/select";
import { type ComponentProps, type ReactNode, useEffect } from "react";
import {
  type ButtonVariant,
  buttonVariants,
} from "@/components/ui/button/variants";
import {
  type FieldSize,
  fieldSizeClass,
  fieldTriggerClass,
  fieldTriggerValueClass,
} from "@/components/ui/field/variants";
import { Icon } from "@/components/ui/icon";
import { inputGroupIconButtonClass } from "@/components/ui/input-group/variants";
import { Spinner } from "@/components/ui/spinner";
import {
  itemIconClass,
  itemIndicatorClass,
  keepListsStill,
  listEmptyClass,
  listGroupLabelClass,
  listItemTextClass,
  listItemVariants,
  listLabelClass,
  listOptionClass,
  listPopupClass,
  listScrollerClass,
  listSearchClass,
  listSearchInputClass,
  listSeparatorClass,
  listStackClass,
  listStatusSpinnerClass,
  listStatusTextClass,
  listStatusVariants,
  passwordManagerIgnore,
  popupArrowClass,
} from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import { selectScrollArrowClass } from "./variants";

/** Holds the value and the open state. The page stays usable while it is open. */
function Select<T = string, Multiple extends boolean | undefined = false>(
  props: ComponentProps<typeof SelectPrimitive<T, Multiple>>,
) {
  return <SelectPrimitive<T, Multiple> modal={false} {...props} />;
}

/** Names the select where there is no `Field`. */
function SelectLabel({
  className,
  ...props
}: ComponentProps<typeof SelectLabelPrimitive> & { className?: string }) {
  return (
    <SelectLabelPrimitive
      {...props}
      className={cn(listLabelClass, className)}
    />
  );
}

/** The button that shows the value and opens the list. */
function SelectTrigger({
  variant = "outline",
  size = "default",
  className,
  children,
  ...props
}: ComponentProps<typeof SelectTriggerPrimitive> & {
  className?: string;
  children?: ReactNode;
  /** Button style. Defaults to "outline". */
  variant?: ButtonVariant;
  /** Height and text size, matching the other form fields. Defaults to "default". */
  size?: FieldSize;
}) {
  return (
    <SelectTriggerPrimitive
      {...props}
      data-variant={variant}
      data-size={size}
      className={cn(
        buttonVariants({ variant, size }),
        fieldSizeClass[size],
        fieldTriggerClass,
        className,
      )}
    >
      {children}
      <Icon
        name="chevron-down"
        className="text-muted-foreground"
        data-icon="inline-end"
      />
    </SelectTriggerPrimitive>
  );
}

/** The text of what is chosen, or the placeholder. */
function SelectValue({
  className,
  ...props
}: ComponentProps<typeof SelectValuePrimitive> & { className?: string }) {
  return (
    <SelectValuePrimitive
      {...props}
      className={cn(fieldTriggerValueClass, className)}
    />
  );
}

/** Empties the value. It is there only while there is one. */
function SelectClear({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectClearPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <SelectClearPrimitive
      aria-label="Clear value"
      {...props}
      className={cn(inputGroupIconButtonClass, className)}
    >
      {children ?? <Icon name="close" />}
    </SelectClearPrimitive>
  );
}

/** The panel. It opens over the button, with the chosen option in place. */
function SelectContent({
  className,
  ...props
}: ComponentProps<typeof SelectContentPrimitive> & { className?: string }) {
  return (
    <SelectContentPrimitive
      side="bottom"
      align="start"
      {...props}
      className={cn(listPopupClass, className)}
    />
  );
}

/** A search field at the top of the list. */
function SelectInput({
  className,
  ...props
}: ComponentProps<typeof SelectInputPrimitive> & { className?: string }) {
  return (
    <SelectInputPrimitive
      // A search row has no label of its own.
      aria-label={props.placeholder}
      {...passwordManagerIgnore}
      render={(input) => (
        <div className={listSearchClass}>
          <input {...input} />
        </div>
      )}
      {...props}
      className={cn(listSearchInputClass, fieldSizeClass.default, className)}
    />
  );
}

/** An option. Its children are its text. Pass a function to write all of it yourself, with a `SelectItemText` and a `SelectItemIndicator`. */
function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectItemPrimitive> & { className?: string }) {
  return (
    <SelectItemPrimitive
      {...props}
      className={cn(listItemVariants(), listOptionClass, className)}
    >
      {typeof children === "function" ? (
        children
      ) : (
        <>
          <SelectItemText>{children}</SelectItemText>
          <SelectItemIndicator />
        </>
      )}
    </SelectItemPrimitive>
  );
}

/** The text of an option. What the search matches in it is bold, if it is plain text. */
function SelectItemText({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectItemTextPrimitive> & { className?: string }) {
  return (
    <SelectItemTextPrimitive
      {...props}
      className={cn(listItemTextClass, className)}
    >
      {typeof children === "string" || typeof children === "function"
        ? children
        : () => children}
    </SelectItemTextPrimitive>
  );
}

/** Shows that an option is chosen. */
function SelectItemIndicator({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectItemIndicatorPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <SelectItemIndicatorPrimitive
      {...props}
      className={cn(itemIndicatorClass, className)}
    >
      {children ?? <Icon name="check" />}
    </SelectItemIndicatorPrimitive>
  );
}

/** With `multiple`, chooses every option, or none. */
function SelectSelectAll({
  className,
  ...props
}: ComponentProps<typeof SelectSelectAllPrimitive> & { className?: string }) {
  return (
    <SelectSelectAllPrimitive
      {...props}
      className={cn(listItemVariants(), className)}
    />
  );
}

/** The options. It scrolls when they do not fit. */
function SelectList({
  className,
  ...props
}: ComponentProps<typeof SelectListPrimitive> & { className?: string }) {
  useEffect(keepListsStill, []);
  return (
    <SelectListPrimitive
      {...props}
      className={cn(listScrollerClass, className)}
    />
  );
}

/** Holds options that belong together. */
function SelectGroup({
  className,
  ...props
}: ComponentProps<typeof SelectGroupPrimitive> & { className?: string }) {
  return (
    <SelectGroupPrimitive
      {...props}
      className={cn(listStackClass, className)}
    />
  );
}

/** Names a group. */
function SelectGroupLabel({
  className,
  ...props
}: ComponentProps<typeof SelectGroupLabelPrimitive> & { className?: string }) {
  return (
    <SelectGroupLabelPrimitive
      {...props}
      className={cn(listGroupLabelClass, className)}
    />
  );
}

/** A line between options. */
function SelectSeparator({
  className,
  ...props
}: ComponentProps<typeof SelectSeparatorPrimitive> & { className?: string }) {
  return (
    <SelectSeparatorPrimitive
      {...props}
      className={cn(listSeparatorClass, className)}
    />
  );
}

/** A spinner while `status` is "loading", then its children. */
function SelectStatus({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectStatusPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <SelectStatusPrimitive
      {...props}
      className={cn(listStatusVariants({ alone: children == null }), className)}
    >
      <Spinner className={listStatusSpinnerClass} />
      <span className={listStatusTextClass}>{children}</span>
    </SelectStatusPrimitive>
  );
}

/** What it says when nothing matches. */
function SelectEmpty({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectEmptyPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <SelectEmptyPrimitive {...props} className={cn(listEmptyClass, className)}>
      {children ?? "No results found."}
    </SelectEmptyPrimitive>
  );
}

/** Points at the field. Put it in the content. */
function SelectArrow({
  className,
  ...props
}: ComponentProps<typeof SelectArrowPrimitive> & { className?: string }) {
  return (
    <SelectArrowPrimitive
      {...props}
      className={cn(popupArrowClass, className)}
    />
  );
}

/** Scrolls a long list up while the pointer rests on it. */
function SelectScrollUpArrow({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectScrollUpArrowPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <SelectScrollUpArrowPrimitive
      {...props}
      className={cn(selectScrollArrowClass, className)}
    >
      {children ?? <Icon name="chevron-up" />}
    </SelectScrollUpArrowPrimitive>
  );
}

/** Scrolls a long list down while the pointer rests on it. */
function SelectScrollDownArrow({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectScrollDownArrowPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <SelectScrollDownArrowPrimitive
      {...props}
      className={cn(selectScrollArrowClass, className)}
    >
      {children ?? <Icon name="chevron-down" />}
    </SelectScrollDownArrowPrimitive>
  );
}

/** The icon of an option. */
function SelectItemIcon({
  className,
  ...props
}: ComponentProps<typeof SelectItemIconPrimitive> & { className?: string }) {
  return (
    <SelectItemIconPrimitive
      {...props}
      className={cn(itemIconClass, className)}
    />
  );
}

/** The icon of the chosen option, in the trigger. */
function SelectValueIcon({
  className,
  ...props
}: ComponentProps<typeof SelectValueIconPrimitive> & { className?: string }) {
  return (
    <SelectValueIconPrimitive
      {...props}
      className={cn(itemIconClass, className)}
    />
  );
}

export {
  Select,
  SelectArrow,
  SelectClear,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectItemIcon,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectScrollDownArrow,
  SelectScrollUpArrow,
  SelectSelectAll,
  SelectSeparator,
  SelectStatus,
  SelectTrigger,
  SelectValue,
  SelectValueIcon,
};
