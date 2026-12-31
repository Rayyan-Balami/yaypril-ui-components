import { cn } from "@/lib/ui/utils";

/** Visual style of a badge. */
export type BadgeVariant =
  "default" | "secondary" | "outline" | "ghost" | "link" | "destructive";

const base =
  "inline-flex w-fit max-w-full shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium no-underline transition-colors motion-reduce:transition-none [&_svg:not([class*='size-'])]:size-3 [&_svg]:shrink-0";

// Only a badge that is a link answers the pointer.
const variants: Record<BadgeVariant, string> = {
  default: "bg-primary text-primary-foreground [a]:hover:bg-primary/90",
  secondary:
    "bg-secondary text-secondary-foreground [a]:hover:bg-secondary-strong",
  outline: "border-input bg-card text-foreground [a]:hover:bg-accent",
  ghost: "text-foreground [a]:hover:bg-accent",
  link: "text-primary underline-offset-4 hover:underline",
  destructive: "bg-destructive/10 text-destructive [a]:hover:bg-destructive/20",
};

/** Classes for a badge. */
export function badgeVariants(
  opts: { variant?: BadgeVariant; class?: Parameters<typeof cn>[0] } = {},
) {
  const { variant = "default" } = opts;
  return cn(base, variants[variant], opts.class);
}
