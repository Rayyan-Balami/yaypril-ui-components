import {
  type ButtonSize,
  buttonVariants,
} from "@/components/ui/button/variants";
import type { FieldSize } from "@/components/ui/field/variants";
import { cn } from "@/lib/ui/utils";

/** The box around a control and what sits beside it. */
export const inputGroupBoxClass = cn(
  "relative flex w-full min-w-0 items-center rounded-lg border border-input bg-card text-foreground outline-none",
  "transition-colors motion-reduce:transition-none",
  "not-has-[input:disabled,textarea:disabled]:not-has-focus-visible:not-has-[[aria-invalid=true],input:user-invalid,textarea:user-invalid]:hover:border-border-hover",
  "has-[input:focus-visible,textarea:focus-visible]:border-border-strong",
  "has-[[aria-invalid=true],input:user-invalid,textarea:user-invalid]:border-destructive",
  "has-[input:disabled,textarea:disabled]:cursor-default has-[input:disabled,textarea:disabled]:opacity-40",
);

/** The group: the box, and how it makes room for what is in it. */
export const inputGroupClass = cn(
  inputGroupBoxClass,
  // The group pads, so the control inside does not pad again.
  "[&_input]:px-0 [&_textarea]:px-0",
  // With a clear button of ours, a search input does not also show the browser's.
  "has-[[data-slot=input-clear]]:[&_input::-webkit-search-cancel-button]:hidden",
  // A clear button at the end sits closer to the edge. It may be in an element of its own.
  "has-[>[data-slot=input-clear]:last-child,>:not([data-slot]):last-child>[data-slot=input-clear]]:pe-1",
  "has-[textarea]:h-auto",
  "has-[[data-slot=combobox-chips]]:h-auto",
  "has-[[data-align=inline-start]>svg]:ps-2.5",
  "has-[[data-align=inline-end]>svg]:pe-2.5",
  "has-[[data-align=inline-start]]:[&_input]:ps-2",
  "has-[[data-align=inline-end]]:[&_input]:pe-2",
  "has-[[data-align=block-start]]:h-auto has-[[data-align=block-start]]:flex-col has-[[data-align=block-start]]:px-0",
  "has-[[data-align=block-end]]:h-auto has-[[data-align=block-end]]:flex-col has-[[data-align=block-end]]:px-0",
  "has-[[data-align=block-start]]:[&_input]:px-3 has-[[data-align=block-start]]:[&_textarea]:px-3",
  "has-[[data-align=block-end]]:[&_input]:px-3 has-[[data-align=block-end]]:[&_textarea]:px-3",
  "has-[[data-align=block-start]]:[&_input]:pb-2 has-[[data-align=block-end]]:[&_input]:pt-2",
);

/** Borderless `<input>` inside `InputGroup`. */
export const inputGroupControlClass =
  "min-w-0 flex-1 rounded-none border-0 bg-transparent text-foreground outline-none " +
  "placeholder:text-muted-foreground disabled:cursor-default";

/** Borderless `<textarea>` inside `InputGroup`. */
export const inputGroupTextareaClass = `${inputGroupControlClass} w-full resize-none`;

/** Ghost icon button in an inline-end `InputGroupAddon`, matching `InputGroupButton`. */
export const inputGroupIconButtonClass = cn(
  buttonVariants({ variant: "ghost", size: "icon-xs" }),
  // The smallest field has less room inside than the button is tall.
  "rounded-[calc(var(--radius)-3px)] in-[[data-slot=input-group][data-size=xs]]:size-6",
);

/** What sits beside the control. */
export const inputGroupAddonClass = cn(
  "flex h-auto shrink-0 cursor-text items-center justify-center gap-2 py-1.5 font-medium text-muted-foreground select-none",
  "[&>svg]:pointer-events-none",
);

/** Where an addon sits relative to the control. */
export type InputGroupAlign =
  "inline-start" | "inline-end" | "block-start" | "block-end";

// A button at either end of a block addon sits closer to the edge. Only the addon's own first and
// last child count: a Button is wrapped, so every one of them is the first child of something.
const blockButtonNudge =
  "[&>:first-child>button]:-ms-1 [&>:last-child>button]:-me-1 [&>button:first-child]:-ms-1 [&>button:last-child]:-me-1";

/** Layout for each addon position. */
export const inputGroupAddonAlignClass: Record<InputGroupAlign, string> = {
  "inline-start":
    "order-first has-[button]:-ms-2 has-[>kbd,>:not(button)>kbd]:-ms-1",
  "inline-end":
    "order-last has-[button]:-me-2 has-[>kbd,>:not(button)>kbd]:-me-1",
  "block-start":
    "order-first w-full justify-start px-3 pt-3 [.border-b]:pb-3 " +
    blockButtonNudge,
  "block-end":
    "order-last w-full justify-start px-3 pb-3 [.border-t]:pt-3 " +
    blockButtonNudge,
};

/** Width of a vertical separator between controls (matches icon button footprint). */
const inputGroupSeparatorWidthClass: Record<FieldSize, string> = {
  xs: "w-7",
  sm: "w-7",
  default: "w-7",
  lg: "w-8",
};

/** Vertical rule with no label, matching `Separator orientation="vertical"`. */
export const inputGroupSeparatorLineClass =
  "pointer-events-none mx-2 block h-full w-px shrink-0 self-stretch border-0 bg-border " +
  // A button after the line sits as close to it as to the group's edge.
  "has-[+[data-align=inline-end]_button]:me-0";

/** Bordered cell for a label between controls (`-`, `to`, …). */
export function inputGroupSeparatorTextVariants(
  opts: { size?: FieldSize; class?: string } = {},
) {
  const { size = "default" } = opts;
  return cn(
    "pointer-events-none mx-2 flex shrink-0 select-none items-center justify-center self-stretch border-x border-border text-sm text-muted-foreground",
    inputGroupSeparatorWidthClass[size],
    opts.class,
  );
}

/** Textarea, addon and chip tweaks. Height, padding, and type size come from fieldSizeClass. */
export const inputGroupSizeClass: Record<FieldSize, string> = {
  xs: "has-[[data-slot=combobox-chips]]:p-px [&_textarea]:min-h-16 [&_textarea]:py-1 [&>[data-slot=input-group-addon]]:py-0",
  sm: "has-[[data-slot=combobox-chips]]:p-[3px] [&_textarea]:min-h-20 [&_textarea]:py-1.5 [&>[data-slot=input-group-addon]]:py-0.5",
  default:
    "has-[[data-slot=combobox-chips]]:p-[5px] [&_textarea]:min-h-24 [&_textarea]:py-2",
  lg: "has-[[data-slot=combobox-chips]]:p-[7px] [&_textarea]:min-h-32 [&_textarea]:py-3 [&>[data-slot=input-group-addon]]:py-2",
};

/** A button in an addon. Its look and its height come from `buttonVariants`. */
export function inputGroupButtonVariants(
  opts: { size?: ButtonSize; class?: string } = {},
) {
  const { size = "xs" } = opts;
  return cn(
    "rounded-[calc(var(--radius)-3px)]",
    // The smallest field has less room inside than the button is tall.
    size === "xs" && "in-[[data-slot=input-group][data-size=xs]]:h-6",
    size === "icon-xs" && "in-[[data-slot=input-group][data-size=xs]]:size-6",
    opts.class,
  );
}

/** Plain text in an addon, such as a unit. */
export const inputGroupTextClass = cn(
  // The same size as the text typed beside it, from the variable fields use.
  "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none",
);
