import { touchTargetClass } from "@/lib/ui/control";
import { backdropClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";

/** "default" sits against the edge of the screen, and "floating" keeps a gap around it. */
export type DrawerVariant = "default" | "floating";

const variants: Record<DrawerVariant, string> = {
  // Rounded on the side that faces the page.
  default:
    "data-[side=bottom]:rounded-t-xl data-[side=left]:rounded-r-xl data-[side=right]:rounded-l-xl data-[side=top]:rounded-b-xl",
  // The panel still reaches the edge, as the SDK measures it, and draws its surface inside the gap.
  floating: cn(
    "isolate border-0 bg-transparent p-8 shadow-none after:hidden",
    "before:absolute before:inset-2 before:-z-10 before:rounded-xl before:border before:border-border before:bg-background before:shadow-popup",
  ),
};

/** The panel. The SDK moves it. */
export function drawerContentVariants(opts: { variant?: DrawerVariant } = {}) {
  const { variant = "default" } = opts;
  return cn(
    "relative mx-auto flex h-fit max-h-[85dvh] w-(--drawer-width) max-w-lg flex-col gap-4 border border-border bg-background p-6 text-sm/normal text-foreground wrap-break-word shadow-(--popup-shadow) outline-none [--drawer-width:100%]",
    "data-[side=left]:ml-0 data-[side=left]:h-full data-[side=left]:max-h-none data-[side=left]:max-w-[85vw] data-[side=left]:[--drawer-width:20rem]",
    "data-[side=right]:mr-0 data-[side=right]:h-full data-[side=right]:max-h-none data-[side=right]:max-w-[85vw] data-[side=right]:[--drawer-width:20rem]",
    // Its colour goes on past the edge of the screen, so a pull shows no gap.
    "after:absolute after:bg-inherit",
    "data-[side=bottom]:border-b-0 data-[side=bottom]:after:-inset-x-px data-[side=bottom]:after:top-full data-[side=bottom]:after:h-24",
    "data-[side=top]:border-t-0 data-[side=top]:after:-inset-x-px data-[side=top]:after:bottom-full data-[side=top]:after:h-24",
    "data-[side=left]:after:inset-y-0 data-[side=left]:after:right-full data-[side=left]:after:w-24",
    "data-[side=right]:after:inset-y-0 data-[side=right]:after:left-full data-[side=right]:after:w-24",
    // It steps back while a drawer opened from inside it is up.
    "scale-[calc(1-var(--drawer-stack,0)*0.04)]",
    variants[variant],
  );
}

/** The dim layer under `DrawerContent`. The SDK fades it as the drawer moves. */
export const drawerBackdropClass = cn(backdropClass, "data-hidden:hidden");

/** The room around the bar, easy to press, which takes half of its height from the padding and the gap. */
export const drawerGripClass =
  "mx-auto -my-3 flex h-6 w-16 shrink-0 items-center justify-center";

/** The bar in `DrawerHandle` and `DrawerGrip`. */
export const drawerBarClass = "h-1 w-10 rounded-full bg-border-strong";

/** Classes for DrawerHeader. */
export const drawerHeaderClass =
  "flex flex-col gap-2 text-start *:data-[slot=drawer-description]:m-0";

/** The title. */
export const drawerTitleClass = "text-lg leading-none font-semibold";

/** What it is about. Outside a header it sits closer to the title. */
export const drawerDescriptionClass = "-mt-2 text-muted-foreground";

/** Classes for DrawerHandle: the grip as a button. */
export const drawerHandleClass = cn(
  drawerGripClass,
  touchTargetClass,
  "group cursor-pointer rounded-full outline-none",
);

/** The bar in `DrawerHandle`, which answers the pointer and the keyboard. */
export const drawerHandleBarClass = cn(
  drawerBarClass,
  "transition-colors group-hover:bg-muted-foreground group-focus-visible:bg-foreground motion-reduce:transition-none",
);

/** The buttons, at the end of a tall drawer. */
export const drawerFooterClass = "mt-auto flex flex-col gap-2";
