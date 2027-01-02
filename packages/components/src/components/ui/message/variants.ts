import { touchTargetClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** The side of a message: "start" for other people, "end" for the reader. */
export type MessageAlign = "start" | "end";

/** Colours of the box. */
export type MessageVariant =
  | "default"
  | "brand"
  | "secondary"
  | "muted"
  | "tinted"
  | "outline"
  | "ghost"
  | "destructive";

const colors: Record<MessageVariant, string> = {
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
export function messageContentVariants(
  opts: { variant?: MessageVariant; pressable?: boolean } = {},
) {
  const { variant = "default", pressable = false } = opts;
  return cn(
    "group/content relative col-start-2 row-start-2 block w-fit max-w-[80%] rounded-xl border border-transparent px-3 py-2 text-start text-sm wrap-anywhere no-underline group-data-[align=end]/message:col-start-1 group-data-[align=end]/message:justify-self-end",
    // Holding it opens its actions, and must not select the text.
    "pointer-coarse:has-[[data-slot=message-actions]]:select-none",
    // Room for the reactions, which hang over the edge.
    "has-[[data-slot=message-reactions][data-side=bottom]:not([hidden])]:mb-4 has-[[data-slot=message-reactions][data-side=top]:not([hidden])]:mt-4",
    colors[variant],
    pressable &&
      "cursor-pointer outline-offset-2 outline-ring transition-opacity hover:opacity-85 focus-visible:outline-2 motion-reduce:transition-none",
  );
}

/** Beside the message, on the side that faces the other people. */
export const messageActionsClass =
  "absolute start-full top-1/2 z-10 flex -translate-y-1/2 items-center px-1 text-foreground opacity-0 transition-opacity motion-reduce:transition-none " +
  "md:pointer-fine:group-hover/content:opacity-100 md:pointer-fine:has-data-open:opacity-100 not-data-held:not-has-data-open:has-focus-visible:opacity-100 " +
  // Without a mouse and the room for it, holding the message shows them as a menu, and only a keyboard shows them here.
  "max-md:start-0 max-md:top-auto max-md:bottom-full max-md:translate-y-0 pointer-coarse:start-0 pointer-coarse:top-auto pointer-coarse:bottom-full pointer-coarse:translate-y-0 max-md:not-has-data-open:pointer-events-none pointer-coarse:not-has-data-open:pointer-events-none " +
  "group-data-[align=end]/message:start-auto group-data-[align=end]/message:end-full max-md:group-data-[align=end]/message:end-0 pointer-coarse:group-data-[align=end]/message:end-0 " +
  // A ghost takes the whole width, so it goes on the corner.
  "group-data-[variant=ghost]/content:start-auto! group-data-[variant=ghost]/content:end-0! group-data-[variant=ghost]/content:top-0 group-data-[variant=ghost]/content:-translate-y-3/4 group-data-[variant=ghost]/content:p-0 group-data-[variant=ghost]/content:[&_button]:bg-card";

/** The avatar, and beside it the header, the box and the footer, from the side it sits on. */
export const messageClass =
  "group/message grid w-full min-w-0 grid-cols-[auto_minmax(0,1fr)] text-sm data-[align=end]:grid-cols-[minmax(0,1fr)_auto]";

/** Messages sent in a row. */
export const messageGroupClass = "flex w-full min-w-0 flex-col gap-1";

/** Level with the box, not the reactions under it. Empty, it still keeps its width, so the messages of a group line up. */
export const messageAvatarClass =
  "row-start-2 me-2 flex min-w-8 items-end justify-center self-end group-data-[align=end]/message:me-0 group-data-[align=end]/message:ms-2 group-has-[[data-slot=message-reactions][data-side=bottom]:not([hidden])]/message:mb-4";

/** The sender. */
export const messageHeaderClass =
  "col-start-2 mb-1 flex items-center gap-2 px-3 text-xs font-medium text-muted-foreground group-data-[align=end]/message:col-start-1 group-data-[align=end]/message:justify-self-end";

/** The time, or buttons that always show. */
export const messageFooterClass =
  "col-start-2 row-start-3 mt-1 flex min-h-4 items-center gap-2 px-3 text-xs font-medium text-muted-foreground group-data-[align=end]/message:col-start-1 group-data-[align=end]/message:justify-self-end";

/** The reactions, which hang over the edge of the box. */
export const messageReactionsClass = cn(
  "absolute flex h-6 items-center rounded-full border bg-card px-px text-xs whitespace-nowrap text-card-foreground tabular-nums",
  "data-[side=bottom]:-bottom-4 data-[side=top]:-top-4 data-[align=end]:end-2 data-[align=start]:start-2",
);

/** One of them, with its count. It fills while the reader is one of those who gave it. */
export const messageReactionClass = cn(
  touchTargetClass,
  "flex h-5 cursor-pointer items-center gap-1 rounded-full px-1.5 outline-ring focus-visible:outline-2 disabled:cursor-not-allowed not-disabled:hover:bg-accent aria-pressed:bg-brand/20",
);

/** The popup of the reaction picker. */
export const messagePickerClass =
  "w-auto gap-0 overflow-hidden p-1 has-[[data-slot=message-reaction-row][hidden]]:p-0";
