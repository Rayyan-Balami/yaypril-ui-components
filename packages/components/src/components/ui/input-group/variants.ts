import { buttonVariants } from "@/components/ui/button/variants";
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

/** Borderless `<input>` inside `InputGroup`. */
export const inputGroupControlClass =
  "min-w-0 flex-1 rounded-none border-0 bg-transparent text-foreground outline-none " +
  "placeholder:text-muted-foreground disabled:cursor-default";

/** Ghost icon button in an inline-end `InputGroupAddon`, matching `InputGroupButton`. */
export const inputGroupIconButtonClass = cn(
  buttonVariants({ variant: "ghost", size: "icon-xs" }),
  // The smallest field has less room inside than the button is tall.
  "rounded-[calc(var(--radius)-3px)] in-[[data-slot=input-group][data-size=xs]]:size-6",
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
  "inline-start": "order-first has-[button]:-ms-2 has-[>kbd]:-ms-1",
  "inline-end": "order-last has-[button]:-me-2 has-[>kbd]:-me-1",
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
  "pointer-events-none mx-2 h-full w-px shrink-0 self-stretch border-0 bg-border " +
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
  xs: "has-[ui-combobox-chips]:p-px [&_textarea]:min-h-16 [&_textarea]:py-1 [&>[data-slot=input-group-addon]]:py-0",
  sm: "has-[ui-combobox-chips]:p-[3px] [&_textarea]:min-h-20 [&_textarea]:py-1.5 [&>[data-slot=input-group-addon]]:py-0.5",
  default:
    "has-[ui-combobox-chips]:p-[5px] [&_textarea]:min-h-24 [&_textarea]:py-2",
  lg: "has-[ui-combobox-chips]:p-[7px] [&_textarea]:min-h-32 [&_textarea]:py-3 [&>[data-slot=input-group-addon]]:py-2",
};
