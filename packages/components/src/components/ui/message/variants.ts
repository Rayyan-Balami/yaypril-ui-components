import { cn } from "@/lib/ui/utils";

/** The side of a message: "start" for other people, "end" for the reader. */
export type MessageAlign = "start" | "end";

/** Colours of a bubble. */
export type MessageBubbleVariant =
  | "default"
  | "brand"
  | "secondary"
  | "muted"
  | "tinted"
  | "outline"
  | "ghost"
  | "destructive";

const colors: Record<MessageBubbleVariant, string> = {
  // The reader's own are filled, and those of other people are not.
  default:
    "bg-primary text-primary-foreground group-data-[align=start]/message:bg-muted group-data-[align=start]/message:text-foreground",
  brand: "bg-brand text-brand-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  muted: "bg-muted",
  tinted: "bg-brand/15",
  outline: "border-border bg-card",
  ghost: "max-w-full px-0 py-0",
  destructive: "bg-destructive/10 text-destructive",
};

/** The box around the words, as wide as they are, up to most of the row. `pressable` is for one that is a link or a button. */
export function messageBubbleVariants(
  opts: { variant?: MessageBubbleVariant; pressable?: boolean } = {},
) {
  const { variant = "default", pressable = false } = opts;
  return cn(
    "group/bubble relative block w-fit max-w-[80%] rounded-lg border border-transparent px-3 py-2 text-start text-sm wrap-anywhere no-underline",
    // Holding it opens its actions, and must not select the text.
    "pointer-coarse:has-[[data-slot=message-actions]]:select-none",
    // Room for the reactions, which hang over the edge.
    "has-[[data-slot=message-reactions][data-side=bottom]:not([hidden])]:mb-4 has-[[data-slot=message-reactions][data-side=top]:not([hidden])]:mt-4",
    colors[variant],
    pressable &&
      "cursor-pointer outline-offset-2 outline-ring transition-opacity duration-(--duration-ui) ease-[var(--ease-in)] hover:opacity-85 focus-visible:outline-2 motion-reduce:transition-none",
  );
}

/** Beside the bubble, on the side that faces the other people. */
export const messageActionsClass =
  "absolute start-full top-1/2 z-10 flex -translate-y-1/2 items-center px-1 text-foreground opacity-0 transition-opacity duration-(--duration-ui) motion-reduce:transition-none " +
  "md:pointer-fine:group-hover/bubble:opacity-100 md:pointer-fine:has-data-open:opacity-100 not-data-held:not-has-data-open:has-focus-visible:opacity-100 " +
  // Without a mouse and the room for it, holding the bubble shows them as a menu, and only a keyboard shows them here.
  "max-md:start-0 max-md:top-auto max-md:bottom-full max-md:translate-y-0 pointer-coarse:start-0 pointer-coarse:top-auto pointer-coarse:bottom-full pointer-coarse:translate-y-0 max-md:not-has-data-open:pointer-events-none pointer-coarse:not-has-data-open:pointer-events-none " +
  "group-data-[align=end]/message:start-auto group-data-[align=end]/message:end-full max-md:group-data-[align=end]/message:end-0 pointer-coarse:group-data-[align=end]/message:end-0 " +
  // A ghost takes the whole width, so it goes on the corner.
  "group-data-[variant=ghost]/bubble:start-auto! group-data-[variant=ghost]/bubble:end-0! group-data-[variant=ghost]/bubble:top-0 group-data-[variant=ghost]/bubble:-translate-y-3/4 group-data-[variant=ghost]/bubble:p-0 group-data-[variant=ghost]/bubble:[&_button]:bg-card";
