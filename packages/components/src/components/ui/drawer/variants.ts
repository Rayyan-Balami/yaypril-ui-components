import { cn } from "@/lib/ui/utils";

/** The panel, rounded on the side that faces the page. The SDK moves it, and web.css draws it. */
export const drawerContentClass = cn(
  "wrap-break-word data-[side=bottom]:rounded-t-lg data-[side=left]:rounded-r-lg data-[side=right]:rounded-l-lg data-[side=top]:rounded-b-lg",
  // It steps back while a drawer opened from inside it is up.
  "scale-[calc(1-var(--drawer-stack,0)*0.04)]",
);

/** The dim layer under `DrawerContent`. The SDK fades it as the drawer moves. */
export const drawerBackdropClass = "bg-black/50 backdrop-blur-xs";

/** The room around the bar, easy to press, which takes half of its height from the padding and the gap. */
export const drawerGripClass =
  "mx-auto -my-3 flex h-6 w-16 shrink-0 items-center justify-center";

/** The bar in `DrawerHandle` and `DrawerGrip`. */
export const drawerBarClass = "h-1 w-10 rounded-full bg-border-strong";
