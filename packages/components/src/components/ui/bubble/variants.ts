/** Colours of a bubble. */
export type BubbleVariant =
  | "default"
  | "brand"
  | "secondary"
  | "muted"
  | "tinted"
  | "outline"
  | "ghost"
  | "destructive";

/** The side a bubble sits on: "start" for other people, "end" for the reader. */
export type BubbleAlign = "start" | "end";

/** As wide as its text, up to most of the row. Inside a Message it takes the message's side. */
export const bubbleClass =
  "group/bubble relative block w-fit max-w-[80%] data-[align=end]:ms-auto group-data-[align=end]/message:ms-auto data-[variant=ghost]:max-w-full " +
  // Room for the reactions, which hang over the edge.
  "has-data-[slot=bubble-reactions]:has-data-[side=bottom]:mb-4 has-data-[slot=bubble-reactions]:has-data-[side=top]:mt-4";

const content =
  "block w-fit max-w-full rounded-lg border border-transparent px-3 py-2 text-start text-sm wrap-anywhere no-underline";

const colors =
  "group-data-[variant=default]/bubble:bg-primary group-data-[variant=default]/bubble:text-primary-foreground " +
  "group-data-[variant=brand]/bubble:bg-brand group-data-[variant=brand]/bubble:text-brand-foreground " +
  "group-data-[variant=secondary]/bubble:bg-secondary group-data-[variant=secondary]/bubble:text-secondary-foreground " +
  "group-data-[variant=muted]/bubble:bg-muted " +
  "group-data-[variant=tinted]/bubble:bg-brand/15 " +
  "group-data-[variant=outline]/bubble:border-border group-data-[variant=outline]/bubble:bg-card " +
  "group-data-[variant=ghost]/bubble:px-0 group-data-[variant=ghost]/bubble:py-0 " +
  "group-data-[variant=destructive]/bubble:bg-destructive/10 group-data-[variant=destructive]/bubble:text-destructive";

/** The coloured box, whose colours come from the Bubble around it. */
export const bubbleContentClass = `${content} ${colors}`;

/** Added to the box when it is a link or a button. */
export const bubblePressableClass =
  "cursor-pointer outline-offset-2 outline-ring transition-opacity duration-(--duration-ui) ease-[var(--ease-in)] hover:opacity-85 focus-visible:outline-2 motion-reduce:transition-none";
