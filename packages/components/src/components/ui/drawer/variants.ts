import { cn } from "@/lib/ui/utils";

/** "default" sits against the edge of the screen, and "floating" keeps a gap around it. */
export type DrawerVariant = "default" | "floating";

const variants: Record<DrawerVariant, string> = {
  // Rounded on the side that faces the page.
  default:
    "data-[side=bottom]:rounded-t-lg data-[side=left]:rounded-r-lg data-[side=right]:rounded-l-lg data-[side=top]:rounded-b-lg",
  // The panel still reaches the edge, as the SDK measures it, and draws its surface inside the gap.
  floating: cn(
    "isolate border-0 bg-transparent p-8 shadow-none after:hidden",
    "before:absolute before:inset-2 before:-z-10 before:rounded-lg before:border before:border-border before:bg-background before:shadow-popup",
  ),
};

/** The panel. The SDK moves it, and web.css draws it. */
export function drawerContentVariants(opts: { variant?: DrawerVariant } = {}) {
  const { variant = "default" } = opts;
  return cn(
    "wrap-break-word",
    // It steps back while a drawer opened from inside it is up.
    "scale-[calc(1-var(--drawer-stack,0)*0.04)]",
    variants[variant],
  );
}

/** The dim layer under `DrawerContent`. The SDK fades it as the drawer moves. */
export const drawerBackdropClass = "bg-black/50 backdrop-blur-xs";

/** The room around the bar, easy to press, which takes half of its height from the padding and the gap. */
export const drawerGripClass =
  "mx-auto -my-3 flex h-6 w-16 shrink-0 items-center justify-center";

/** The bar in `DrawerHandle` and `DrawerGrip`. */
export const drawerBarClass = "h-1 w-10 rounded-full bg-border-strong";
