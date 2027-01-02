"use client";

import {
  ComboboxArrow as ComboboxArrowPrimitive,
  ComboboxChip as ComboboxChipPrimitive,
  ComboboxChipRemove as ComboboxChipRemovePrimitive,
  ComboboxChipsOverflow as ComboboxChipsOverflowPrimitive,
  ComboboxChips as ComboboxChipsPrimitive,
  ComboboxClear as ComboboxClearPrimitive,
  ComboboxContent as ComboboxContentPrimitive,
  ComboboxCreate as ComboboxCreatePrimitive,
  ComboboxEmpty as ComboboxEmptyPrimitive,
  ComboboxGroupLabel as ComboboxGroupLabelPrimitive,
  ComboboxGroup as ComboboxGroupPrimitive,
  ComboboxInput as ComboboxInputPrimitive,
  ComboboxItemIcon as ComboboxItemIconPrimitive,
  ComboboxItemIndicator as ComboboxItemIndicatorPrimitive,
  ComboboxItem as ComboboxItemPrimitive,
  ComboboxItemText as ComboboxItemTextPrimitive,
  ComboboxLabel as ComboboxLabelPrimitive,
  ComboboxList as ComboboxListPrimitive,
  Combobox as ComboboxPrimitive,
  ComboboxSelectAll as ComboboxSelectAllPrimitive,
  ComboboxSeparator as ComboboxSeparatorPrimitive,
  ComboboxStatus as ComboboxStatusPrimitive,
  ComboboxTrigger as ComboboxTriggerPrimitive,
  ComboboxValue,
  ComboboxValueIcon as ComboboxValueIconPrimitive,
  createComboboxController,
} from "@ui-sdk/react/combobox";
import { FieldControl } from "@ui-sdk/react/field";
import { mergeProps } from "@ui-sdk/react/primitive";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type RefObject,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type ButtonVariant,
  buttonVariants,
} from "@/components/ui/button/variants";
import {
  type FieldSize,
  fieldControlClass,
  fieldFocusClass,
  fieldSizeClass,
  fieldTriggerClass,
  fieldTriggerValueClass,
} from "@/components/ui/field/variants";
import { Icon } from "@/components/ui/icon";
import {
  inputGroupControlClass,
  inputGroupIconButtonClass,
} from "@/components/ui/input-group/variants";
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
import {
  comboboxChipClass,
  comboboxChipRemoveClass,
  comboboxChipsClass,
  comboboxChipsInputClass,
  comboboxChipsOverflowClass,
} from "./variants";

/** The field the list lines up with (the trigger, the input, or the group around the input), the list, and what empties the search. */
const PartsContext = createContext<{
  controller?: { setQuery: (query: string) => unknown };
  field: RefObject<HTMLElement | null>;
  content: RefObject<HTMLDivElement | null>;
}>({ field: { current: null }, content: { current: null } });

/** Holds the value, the search text and the open state. The page stays usable while it is open. */
function Combobox<T = string, Multiple extends boolean | undefined = false>(
  props: ComponentProps<typeof ComboboxPrimitive<T, Multiple>>,
) {
  const field = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [own] = useState(createComboboxController);
  const controller = props.controller ?? own;
  const parts = useMemo(() => ({ controller, field, content }), [controller]);
  return (
    <PartsContext value={parts}>
      <ComboboxPrimitive<T, Multiple>
        modal={false}
        {...props}
        controller={controller}
        onOpenChangeComplete={(open) => {
          props.onOpenChangeComplete?.(open);
          // The search field goes with the list, so focus goes back to the trigger.
          const at = document.activeElement;
          const lost = at === document.body || content.current?.contains(at);
          if (!open && lost && field.current instanceof HTMLButtonElement)
            field.current.focus();
        }}
      />
    </PartsContext>
  );
}

/** Names the combobox where there is no `Field`. */
function ComboboxLabel({
  className,
  ...props
}: ComponentProps<typeof ComboboxLabelPrimitive> & { className?: string }) {
  return (
    <ComboboxLabelPrimitive
      {...props}
      className={cn(listLabelClass, className)}
    />
  );
}

/** A button that shows what is chosen, or its children while nothing is. Put the input in the content with it. */
function ComboboxTrigger({
  variant = "outline",
  size = "default",
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxTriggerPrimitive> & {
  className?: string;
  children?: ReactNode;
  /** Button style. Defaults to "outline". */
  variant?: ButtonVariant;
  /** Height and text size, matching the other form fields. Defaults to "default". */
  size?: FieldSize;
}) {
  const { field } = useContext(PartsContext);
  const name = props["aria-label"];
  // The browser takes a required combobox without a value to its hidden input.
  useEffect(() => {
    const onFocus = ({ target }: FocusEvent) => {
      const trigger = field.current;
      if (!trigger || !(target instanceof HTMLTextAreaElement)) return;
      const own = [
        ...document.querySelectorAll("[data-slot=combobox-form-input]"),
      ].find(
        (input) =>
          trigger.compareDocumentPosition(input) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      );
      if (target === own) trigger.focus();
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, [field]);
  return (
    <ComboboxValue>
      {({ label }) => (
        <FieldControl
          render={
            <ComboboxTriggerPrimitive
              {...mergeProps({ ref: field }, props)}
              // The name would hide the value from a screen reader.
              aria-label={name && label ? `${name}: ${label}` : name}
              data-variant={variant}
              data-size={size}
              className={cn(
                buttonVariants({ variant, size }),
                fieldSizeClass[size],
                fieldTriggerClass,
                className,
              )}
            >
              <span
                data-placeholder={label ? undefined : ""}
                className={fieldTriggerValueClass}
              >
                {label || children}
              </span>
              <Icon
                name="chevron-down"
                className="text-muted-foreground"
                data-icon="inline-end"
              />
            </ComboboxTriggerPrimitive>
          }
        />
      )}
    </ComboboxValue>
  );
}

/** Holds the search field. Each time the list opens it is empty and takes the focus. */
function SearchRow({ open, children }: { open: boolean; children: ReactNode }) {
  const { controller } = useContext(PartsContext);
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    controller?.setQuery("");
    row.current?.querySelector("input")?.focus({ preventScroll: true });
  }, [controller, open]);
  return (
    <div ref={row} className={listSearchClass}>
      {children}
    </div>
  );
}

/** The search field at the top of the list. */
function ComboboxSearch({
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof ComboboxInputPrimitive>, "size"> & {
  className?: string;
  size: FieldSize;
}) {
  return (
    <ComboboxInputPrimitive
      // A search row has no label of its own; a field is named by its label.
      aria-label={props.placeholder}
      {...passwordManagerIgnore}
      render={(input, { open }) => (
        <SearchRow open={open}>
          <input {...input} />
        </SearchRow>
      )}
      {...props}
      className={cn(listSearchInputClass, fieldSizeClass[size], className)}
    />
  );
}

/** Where the search text is typed: a field of its own, or the top of the list. */
function ComboboxInput({
  variant = "default",
  size = "default",
  className,
  ...props
}: Omit<ComponentProps<typeof ComboboxInputPrimitive>, "size"> & {
  className?: string;
  /** "default" is a field. "panel" is the search row in `ComboboxContent`. "grouped" goes in an `InputGroup`. */
  variant?: "default" | "panel" | "grouped";
  /** Height and padding of the field. Defaults to "default". */
  size?: FieldSize;
}) {
  const { field } = useContext(PartsContext);
  const setField = useCallback(
    (input: HTMLInputElement | null) => {
      field.current =
        input?.closest<HTMLElement>("[data-slot=input-group]") ?? input;
    },
    [field],
  );
  if (variant === "panel")
    return <ComboboxSearch {...props} size={size} className={className} />;
  return (
    <ComboboxInputPrimitive
      {...passwordManagerIgnore}
      {...mergeProps({ ref: setField }, props)}
      data-size={size}
      className={cn(
        variant === "grouped"
          ? [inputGroupControlClass, comboboxChipsInputClass]
          : [fieldControlClass, fieldFocusClass, fieldSizeClass[size]],
        className,
      )}
    />
  );
}

/** Empties the value. It is there only while there is one. */
function ComboboxClear({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxClearPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ComboboxClearPrimitive
      aria-label="Clear value"
      tabIndex={-1}
      {...props}
      className={cn(inputGroupIconButtonClass, className)}
    >
      {children ?? <Icon name="close" />}
    </ComboboxClearPrimitive>
  );
}

/** The panel. It is as wide as the field, and opens below it. */
function ComboboxContent({
  className,
  ...props
}: ComponentProps<typeof ComboboxContentPrimitive> & { className?: string }) {
  const { field, content } = useContext(PartsContext);
  return (
    <ComboboxContentPrimitive
      side="bottom"
      align="start"
      anchor={{
        getBoundingClientRect: () =>
          field.current?.getBoundingClientRect() ?? new DOMRect(),
      }}
      {...mergeProps({ ref: content }, props)}
      className={cn(listPopupClass, className)}
    />
  );
}

/** The chosen values, each with a button that removes it, then what you put in it. */
function ComboboxChips({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxChipsPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ComboboxChipsPrimitive
      {...props}
      className={cn(comboboxChipsClass, className)}
    >
      <ComboboxValue>
        {({ value, labels }) =>
          Array.isArray(value) &&
          value.map((each, index) => (
            <ComboboxChip key={labels[index]} value={each}>
              {labels[index]}
              <ComboboxChipRemove />
            </ComboboxChip>
          ))
        }
      </ComboboxValue>
      {children}
    </ComboboxChipsPrimitive>
  );
}

/** One chosen value. */
function ComboboxChip({
  className,
  ...props
}: ComponentProps<typeof ComboboxChipPrimitive> & { className?: string }) {
  return (
    <ComboboxChipPrimitive
      {...props}
      className={cn(comboboxChipClass, className)}
    />
  );
}

/** The button that removes it. */
function ComboboxChipRemove({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxChipRemovePrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ComboboxChipRemovePrimitive
      aria-label="Remove"
      {...props}
      className={cn(comboboxChipRemoveClass, className)}
    >
      {children ?? <Icon name="close" className="size-3" />}
    </ComboboxChipRemovePrimitive>
  );
}

/** Keeps the chips on one line, and counts those that do not fit. */
function ComboboxChipsOverflow({
  className,
  ...props
}: ComponentProps<typeof ComboboxChipsOverflowPrimitive> & {
  className?: string;
}) {
  return (
    <ComboboxChipsOverflowPrimitive
      {...props}
      className={cn(comboboxChipsOverflowClass, className)}
    />
  );
}

/** An option. Its children are its text. Pass a function to write all of it yourself, with a `ComboboxItemText` and a `ComboboxItemIndicator`. */
function ComboboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxItemPrimitive> & { className?: string }) {
  return (
    <ComboboxItemPrimitive
      {...props}
      className={cn(listItemVariants(), listOptionClass, className)}
    >
      {typeof children === "function" ? (
        children
      ) : (
        <>
          <ComboboxItemText>{children}</ComboboxItemText>
          <ComboboxItemIndicator />
        </>
      )}
    </ComboboxItemPrimitive>
  );
}

/** The text of an option. What the search matches in it is bold, if it is plain text. */
function ComboboxItemText({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxItemTextPrimitive> & { className?: string }) {
  return (
    <ComboboxItemTextPrimitive
      {...props}
      className={cn(listItemTextClass, className)}
    >
      {typeof children === "string" || typeof children === "function"
        ? children
        : () => children}
    </ComboboxItemTextPrimitive>
  );
}

/** Shows that an option is chosen. */
function ComboboxItemIndicator({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxItemIndicatorPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ComboboxItemIndicatorPrimitive
      {...props}
      className={cn(itemIndicatorClass, className)}
    >
      {children ?? <Icon name="check" />}
    </ComboboxItemIndicatorPrimitive>
  );
}

/** With `multiple`, chooses every option, or none. */
function ComboboxSelectAll({
  className,
  ...props
}: ComponentProps<typeof ComboboxSelectAllPrimitive> & { className?: string }) {
  return (
    <ComboboxSelectAllPrimitive
      {...props}
      className={cn(listItemVariants(), className)}
    />
  );
}

/** The options. It scrolls when they do not fit. */
function ComboboxList({
  className,
  ...props
}: ComponentProps<typeof ComboboxListPrimitive> & { className?: string }) {
  useEffect(keepListsStill, []);
  return (
    <ComboboxListPrimitive
      {...props}
      className={cn(listScrollerClass, className)}
    />
  );
}

/** Holds options that belong together. */
function ComboboxGroup({
  className,
  ...props
}: ComponentProps<typeof ComboboxGroupPrimitive> & { className?: string }) {
  return (
    <ComboboxGroupPrimitive
      {...props}
      className={cn(listStackClass, className)}
    />
  );
}

/** Names a group. */
function ComboboxGroupLabel({
  className,
  ...props
}: ComponentProps<typeof ComboboxGroupLabelPrimitive> & {
  className?: string;
}) {
  return (
    <ComboboxGroupLabelPrimitive
      {...props}
      className={cn(listGroupLabelClass, className)}
    />
  );
}

/** A line between options. */
function ComboboxSeparator({
  className,
  ...props
}: ComponentProps<typeof ComboboxSeparatorPrimitive> & { className?: string }) {
  return (
    <ComboboxSeparatorPrimitive
      {...props}
      className={cn(listSeparatorClass, className)}
    />
  );
}

/** A spinner while `status` is "loading", then its children. */
function ComboboxStatus({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxStatusPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ComboboxStatusPrimitive
      {...props}
      className={cn(listStatusVariants({ alone: children == null }), className)}
    >
      <Spinner className={listStatusSpinnerClass} />
      <span className={listStatusTextClass}>{children}</span>
    </ComboboxStatusPrimitive>
  );
}

/** What it says when nothing matches. */
function ComboboxEmpty({
  className,
  children,
  ...props
}: ComponentProps<typeof ComboboxEmptyPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ComboboxEmptyPrimitive
      {...props}
      className={cn(listEmptyClass, className)}
    >
      {children ?? "No results found."}
    </ComboboxEmptyPrimitive>
  );
}

/** Points at the field. Put it in the content. */
function ComboboxArrow({
  className,
  ...props
}: ComponentProps<typeof ComboboxArrowPrimitive> & { className?: string }) {
  return (
    <ComboboxArrowPrimitive
      {...props}
      className={cn(popupArrowClass, className)}
    />
  );
}

/** Offers the typed text as a new option, while no option is the same. */
function ComboboxCreate({
  className,
  ...props
}: ComponentProps<typeof ComboboxCreatePrimitive> & { className?: string }) {
  return (
    <ComboboxCreatePrimitive
      {...props}
      className={cn(listItemVariants(), className)}
    />
  );
}

/** The icon of an option. */
function ComboboxItemIcon({
  className,
  ...props
}: ComponentProps<typeof ComboboxItemIconPrimitive> & { className?: string }) {
  return (
    <ComboboxItemIconPrimitive
      {...props}
      className={cn(itemIconClass, className)}
    />
  );
}

/** The icon of the chosen option. */
function ComboboxValueIcon({
  className,
  ...props
}: ComponentProps<typeof ComboboxValueIconPrimitive> & { className?: string }) {
  return (
    <ComboboxValueIconPrimitive
      {...props}
      className={cn(itemIconClass, className)}
    />
  );
}

export {
  Combobox,
  ComboboxArrow,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxChipsOverflow,
  ComboboxClear,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxSelectAll,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxValueIcon,
};
