import { cn } from "@/lib/ui/utils";

/** Visual style of an alert. */
export type AlertVariant = "default" | "destructive";

// An <Icon> placed first gets a column of its own.
const base =
  "grid w-full grid-cols-[minmax(0,1fr)] items-start gap-y-1 rounded-xl border border-border bg-card px-4 py-3 text-sm " +
  "has-[>svg]:grid-cols-[1rem_minmax(0,1fr)] has-[>svg]:gap-x-3 [&>svg]:row-span-2 [&>svg]:mt-0.5 [&>svg:not([class*='size-'])]:size-4 [&>svg~*]:col-start-2";

const variants: Record<AlertVariant, string> = {
  default: "text-card-foreground",
  destructive:
    "text-destructive [&_[data-slot=alert-description]]:text-destructive/90",
};

/** Classes for an alert. */
export function alertVariants(
  opts: { variant?: AlertVariant; class?: string | null } = {},
) {
  const { variant = "default" } = opts;
  return cn(base, variants[variant], opts.class);
}

/** Classes for AlertTitle. */
export const alertTitleClass = "block font-medium leading-snug";

/** Classes for AlertDescription. */
export const alertDescriptionClass =
  "block text-muted-foreground [&_p]:leading-relaxed";

/** Classes for AlertAction. */
export const alertActionClass = "mt-2 flex gap-2";
