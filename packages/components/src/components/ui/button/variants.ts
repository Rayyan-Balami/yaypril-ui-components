import { touchTargetClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** Visual style of a button. */
export type ButtonVariant =
  | "default"
  | "brand"
  | "secondary"
  | "secondary-outline"
  | "outline"
  | "card"
  | "link"
  | "ghost"
  | "ghost-strong"
  | "destructive";

/** Height and padding. The icon sizes are square, for a button that holds only an icon. */
export type ButtonSize =
  "xs" | "sm" | "default" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";

const base =
  `${touchTargetClass} ` +
  "inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap gap-2 max-w-full rounded-lg border border-transparent text-sm font-medium no-underline " +
  "transition-[color,background-color,border-color,scale] " +
  "outline-none focus-visible:border-border-strong " +
  "motion-safe:not-disabled:not-data-disabled:[&:is(:active,[data-press])]:scale-[0.99] motion-reduce:transition-none " +
  "disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40 [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  default:
    "bg-primary border-primary text-primary-foreground not-disabled:not-data-disabled:hover:bg-primary/90 data-open:bg-primary/90 **:data-placeholder:text-current/70! **:data-[icon=inline-end]:text-current!",
  brand:
    "bg-brand border-brand text-brand-foreground not-disabled:not-data-disabled:hover:bg-brand/90 data-open:bg-brand/90 **:data-placeholder:text-current/70! **:data-[icon=inline-end]:text-current!",
  secondary:
    "border-secondary bg-secondary text-secondary-foreground not-disabled:not-data-disabled:hover:border-secondary-strong not-disabled:not-data-disabled:hover:bg-secondary-strong data-open:border-secondary-strong data-open:bg-secondary-strong",
  "secondary-outline":
    "border-border bg-secondary text-secondary-foreground not-disabled:not-data-disabled:hover:bg-secondary-strong data-open:bg-secondary-strong",
  outline:
    "border-input bg-card text-foreground not-disabled:not-data-disabled:hover:bg-accent data-open:bg-accent",
  card: "bg-card text-card-foreground not-disabled:not-data-disabled:hover:bg-accent data-open:bg-accent",
  link: "bg-transparent text-primary underline-offset-4 not-disabled:not-data-disabled:hover:underline data-open:underline motion-safe:not-disabled:not-data-disabled:[&:is(:active,[data-press])]:scale-100",
  ghost:
    "bg-transparent text-foreground not-disabled:not-data-disabled:hover:border-secondary not-disabled:not-data-disabled:hover:bg-secondary not-disabled:not-data-disabled:hover:text-secondary-foreground data-open:border-secondary data-open:bg-secondary data-open:text-secondary-foreground",
  "ghost-strong":
    "bg-transparent text-foreground not-disabled:not-data-disabled:hover:border-secondary-strong not-disabled:not-data-disabled:hover:bg-secondary-strong not-disabled:not-data-disabled:hover:text-secondary-foreground data-open:border-secondary-strong data-open:bg-secondary-strong data-open:text-secondary-foreground",
  destructive:
    "bg-destructive/10 text-destructive not-disabled:not-data-disabled:hover:bg-destructive/20 data-open:bg-destructive/20",
};

// The side with an icon (`data-icon`) has less padding, as the icon has room of its own around it.
const sizes: Record<ButtonSize, string> = {
  default:
    "min-h-9 px-4 has-[[data-icon=inline-start]]:ps-3 has-[[data-icon=inline-end]]:pe-3",
  xs: "h-7 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg gap-1 px-2 text-xs has-[[data-icon=inline-start]]:ps-1.5 has-[[data-icon=inline-end]]:pe-1.5 [&_svg:not([class*='size-'])]:size-3.5",
  sm: "min-h-8 gap-1.5 px-3 has-[[data-icon=inline-start]]:ps-2.5 has-[[data-icon=inline-end]]:pe-2.5",
  lg: "min-h-10 px-6 text-base has-[[data-icon=inline-start]]:ps-4 has-[[data-icon=inline-end]]:pe-4",
  icon: "size-9 p-0",
  "icon-xs":
    "size-7 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg p-0 [&_svg:not([class*='size-'])]:size-3.5",
  "icon-sm": "size-8 p-0",
  "icon-lg": "size-10 p-0",
};

/** Classes for a button, or for a link that looks like one. */
export function buttonVariants(
  opts: {
    variant?: ButtonVariant;
    size?: ButtonSize;
    class?: string | null;
  } = {},
) {
  const { variant = "default", size = "default" } = opts;
  return cn(base, variants[variant], sizes[size], opts.class);
}

/** What a button holds. It keeps its width, unseen, while an action runs. */
export const buttonContentClass =
  "inline-flex grow items-center [justify-content:inherit] gap-[inherit] [[data-pending]>&]:opacity-0";

/** The spinner over it while an action runs. */
export const buttonSpinnerClass =
  "absolute inset-0 hidden items-center justify-center [[data-pending]>&]:flex";
