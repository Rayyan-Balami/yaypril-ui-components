import { touchTargetClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** Visual style of a toggle. */
export type ToggleVariant = "default" | "outline";

/** Height and padding of a toggle, the same heights as a button. */
export type ToggleSize = "xs" | "sm" | "default" | "lg";

const base = cn(
  touchTargetClass,
  "relative m-0 inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-transparent bg-transparent text-sm font-medium text-foreground",
  "transition-[color,background-color,border-color] motion-reduce:transition-none",
  "not-disabled:not-data-disabled:hover:bg-accent data-pressed:bg-accent data-mixed:bg-accent",
  "outline-none focus-visible:z-10 focus-visible:border-border-strong",
  "disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40 [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  // An icon alone is in a square.
  "[&[aria-label]:has(>svg:only-child)]:px-0",
  // A group gives its toggles one look and one size.
  "group-data-[variant=outline]/toggle-group:not-focus-visible:border-input",
  "group-data-[size=xs]/toggle-group:h-7 group-data-[size=xs]/toggle-group:min-w-7 group-data-[size=xs]/toggle-group:px-1.5 group-data-[size=xs]/toggle-group:text-xs",
  "group-data-[size=sm]/toggle-group:h-8 group-data-[size=sm]/toggle-group:min-w-8",
  "group-data-[size=lg]/toggle-group:h-10 group-data-[size=lg]/toggle-group:min-w-10",
  // With no space between them they share their borders, and only the ends are round.
  "group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:group-data-[orientation=horizontal]/toggle-group:-ms-px group-data-[spacing=0]/toggle-group:group-data-[orientation=vertical]/toggle-group:-mt-px data-pressed:z-1",
  "group-data-[spacing=0]/toggle-group:group-data-[orientation=horizontal]/toggle-group:[&:is([data-slot=toggle-group]>:first-child,[data-slot=toggle-group]>:first-child>*)]:rounded-s-lg group-data-[spacing=0]/toggle-group:group-data-[orientation=horizontal]/toggle-group:[&:is([data-slot=toggle-group]>:last-child,[data-slot=toggle-group]>:last-child>*)]:rounded-e-lg",
  "group-data-[spacing=0]/toggle-group:group-data-[orientation=vertical]/toggle-group:[&:is([data-slot=toggle-group]>:first-child,[data-slot=toggle-group]>:first-child>*)]:rounded-t-lg group-data-[spacing=0]/toggle-group:group-data-[orientation=vertical]/toggle-group:[&:is([data-slot=toggle-group]>:last-child,[data-slot=toggle-group]>:last-child>*)]:rounded-b-lg",
);

const variants: Record<ToggleVariant, string> = {
  default: "",
  outline: "not-focus-visible:border-input",
};

const sizes: Record<ToggleSize, string> = {
  xs: "h-7 rounded-[min(var(--radius-md),10px)] min-w-7 px-1.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
  sm: "h-8 min-w-8 px-2",
  default: "h-9 min-w-9 px-2.5",
  lg: "h-10 min-w-10 px-2.5",
};

/** Classes for a toggle. */
export function toggleVariants(
  opts: {
    variant?: ToggleVariant;
    size?: ToggleSize;
    class?: string | null;
  } = {},
) {
  const { variant = "default", size = "default" } = opts;
  return cn(base, variants[variant], sizes[size], opts.class);
}

/** The room between the toggles of a group, as in the spacing scale. With none they are joined. */
export const toggleGroupSpacingClass = {
  0: "gap-0 data-[orientation=horizontal]:ps-px data-[orientation=vertical]:pt-px",
  1: "gap-1",
  2: "gap-2",
} as const;

/** A row or a column of toggles. */
export const toggleGroupClass =
  "group/toggle-group flex w-fit items-center p-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch";
