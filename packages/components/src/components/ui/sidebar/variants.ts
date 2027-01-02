import { cn } from "@/lib/ui/utils";

/** "sidebar" sits against the edge, "floating" is a card with a gap around it, and "inset" makes a card of the page. */
export type SidebarVariant = "sidebar" | "floating" | "inset";

/** Height and text size of a row in the menu. */
export type SidebarMenuButtonSize = "sm" | "default" | "lg";

const moves = "motion-safe:group-data-moves/sidebar-wrapper:duration-250";
const ring =
  "ring-sidebar-ring outline-none focus-visible:ring-2 [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0";
/** A link has no disabled of its own, so it says so with `aria-disabled`. */
const rowDisabled =
  "disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40";
const hover = "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground";

/** The room the sidebar takes in the page. It is as wide as what shows of the sidebar. */
export const sidebarPanelClass = cn(
  "group flex shrink-0 text-sidebar-foreground data-[side=left]:justify-end",
  "motion-safe:group-data-moves/sidebar-wrapper:transition-[width]",
  moves,
  "w-(--sidebar-width) data-[collapsible=offcanvas]:w-0 data-[collapsible=icon]:w-(--sidebar-width-icon)",
  "data-[collapsible=icon]:data-[variant=floating]:w-[calc(var(--sidebar-width-icon)+1rem+2px)] data-[collapsible=icon]:data-[variant=inset]:w-[calc(var(--sidebar-width-icon)+1rem)]",
  // Closed on a small screen until asked for. A drawer takes no room there at all.
  "max-md:w-0 max-md:group-data-open-mobile/sidebar-wrapper:data-[mobile=push]:w-(--sidebar-width-mobile)",
);

/** The sidebar itself, which stays in view as the page scrolls. */
export const sidebarContainerClass = cn(
  "sticky top-0 flex h-svh max-h-full w-(--sidebar-width) shrink-0 flex-col self-start outline-none",
  "motion-safe:group-data-moves/sidebar-wrapper:transition-[width,visibility]",
  // Opening, it can be focused at once.
  "motion-safe:md:group-data-moves/sidebar-wrapper:group-data-[state=expanded]:transition-[width]",
  "motion-safe:max-md:group-data-moves/sidebar-wrapper:group-data-open-mobile/sidebar-wrapper:transition-[width]",
  moves,
  "group-data-[variant=floating]:p-2 group-data-[variant=inset]:p-2 group-data-[variant=sidebar]:group-data-[side=left]:border-e group-data-[variant=sidebar]:group-data-[side=right]:border-s border-sidebar-border",
  "group-data-[collapsible=icon]:w-full",
  // Closed, nothing in it can be reached.
  "group-data-[collapsible=offcanvas]:invisible max-md:invisible max-md:w-(--sidebar-width-mobile)",
  "max-md:group-data-open-mobile/sidebar-wrapper:visible max-md:group-data-[mobile=drawer]:hidden",
);

/** The drawer it is in on a small screen. */
export function sidebarDrawerVariants(opts: { variant?: SidebarVariant } = {}) {
  return cn(
    "w-(--sidebar-width-mobile) gap-0 text-sidebar-foreground",
    // The surface is the sidebar's own, so the drawer draws none.
    opts.variant === "floating"
      ? "p-2 before:hidden"
      : "bg-sidebar p-0 data-[side=left]:rounded-none data-[side=right]:rounded-none",
  );
}

/** The surface, which the parts are in. */
export const sidebarInnerClass =
  "flex size-full min-h-0 flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow-sm";

/** The page beside it, which "inset" makes a card. */
export const sidebarInsetClass = cn(
  "relative flex min-w-0 flex-1 flex-col bg-background transition-opacity duration-250 motion-reduce:transition-none",
  "md:group-has-data-[variant=inset]/sidebar-wrapper:m-2 md:group-has-data-[variant=inset]/sidebar-wrapper:rounded-xl md:group-has-data-[variant=inset]/sidebar-wrapper:shadow-sm",
  // The open sidebar has a gap of its own on that side.
  "md:group-has-[[data-variant=inset][data-side=left][data-state=expanded]]/sidebar-wrapper:ms-0 md:group-has-[[data-variant=inset][data-side=right][data-state=expanded]]/sidebar-wrapper:me-0",
  // Pushed, it keeps its width and goes over the edge.
  "max-md:group-has-data-[mobile=push]/sidebar-wrapper:w-full max-md:group-has-data-[mobile=push]/sidebar-wrapper:flex-none",
  "group-data-pushed/sidebar-wrapper:opacity-50",
);

/** The edge of the sidebar, which opens and closes it. */
export const sidebarRailClass = cn(
  "visible absolute inset-y-0 z-20 hidden w-4 cursor-ew-resize outline-none md:flex",
  "after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 hover:after:bg-sidebar-border",
  "group-data-[side=left]:-end-2 group-data-[side=right]:-start-2",
);

/** The name of a group. It leaves when only the icons are left. */
export const sidebarGroupLabelClass = cn(
  "flex h-8 w-full shrink-0 items-center rounded-md px-2 text-start text-xs font-medium text-sidebar-foreground/70",
  "transition-[margin,opacity,visibility] duration-250 motion-reduce:transition-none",
  "group-data-[collapsible=icon]:invisible group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
  ring,
);

const action = cn(
  "absolute end-1 flex size-5 min-h-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-sidebar-foreground",
  // Easier to press on a small screen.
  "after:absolute after:-inset-2 md:after:hidden",
  "group-data-[collapsible=icon]:hidden",
  hover,
  ring,
);

/** The button beside the name of a group. */
export const sidebarGroupActionClass = cn(action, "top-3.5 end-3");

/** In the middle of the row it belongs to, whatever the size of its button. */
const beside =
  "top-1.5 group-has-[[data-sidebar=menu-button][data-size=sm]]/menu-item:top-1 group-has-[[data-sidebar=menu-button][data-size=lg]]/menu-item:top-3.5";

/** The count at the end of a row. */
export const sidebarMenuBadgeClass = cn(
  "pointer-events-none absolute end-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium text-sidebar-foreground tabular-nums select-none",
  "group-data-[collapsible=icon]:hidden",
  beside,
);

/** Classes of the button at the end of a row, also for a MenuTrigger there. */
export function sidebarMenuActionVariants(
  opts: { showOnHover?: boolean } = {},
) {
  return cn(
    action,
    beside,
    opts.showOnHover &&
      "group-has-focus-visible/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-open:opacity-100 md:not-pointer-coarse:opacity-0",
  );
}

const buttonSizes: Record<SidebarMenuButtonSize, string> = {
  default: "h-8 text-sm",
  sm: "h-7 text-xs",
  lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
};

/** Classes of a row in the menu, also for a MenuTrigger that looks like one. */
export function sidebarMenuButtonVariants(
  opts: { variant?: "default" | "outline"; size?: SidebarMenuButtonSize } = {},
) {
  const { variant = "default", size = "default" } = opts;
  return cn(
    "flex min-h-0 w-full cursor-pointer items-center justify-start gap-2 overflow-hidden rounded-md border-0 p-2 text-start font-normal text-sidebar-foreground no-underline",
    "transition-[width,height,padding] duration-250 motion-reduce:transition-none",
    "group-has-data-[sidebar=menu-action]/menu-item:pe-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2!",
    "active:bg-sidebar-accent active:text-sidebar-accent-foreground data-open:hover:bg-sidebar-accent",
    "aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium aria-[current=page]:text-sidebar-accent-foreground",
    rowDisabled,
    "[&>span:last-child]:truncate",
    hover,
    ring,
    // A trigger looks the same open, over what the button it is made of does.
    variant === "default" && "bg-transparent data-open:bg-transparent",
    variant === "outline" &&
      "bg-background data-open:bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:shadow-[0_0_0_1px_var(--sidebar-accent)]",
    buttonSizes[size],
  );
}

/** A row of a menu inside a row. */
export const sidebarMenuSubButtonClass = cn(
  "flex h-7 w-full min-w-0 -translate-x-px rtl:translate-x-px cursor-pointer bg-transparent items-center gap-2 overflow-hidden rounded-md px-2 text-start text-sidebar-foreground no-underline",
  "aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground [&>span:last-child]:truncate",
  rowDisabled,
  "data-[size=default]:text-sm data-[size=sm]:text-xs",
  hover,
  ring,
);

/** Classes for Sidebar. */
export const sidebarClass =
  "sticky top-0 flex h-svh max-h-full w-(--sidebar-width) shrink-0 flex-col self-start bg-sidebar text-sidebar-foreground";

/** Classes for SidebarContent. */
export const sidebarContentClass =
  "flex min-h-0 flex-1 flex-col gap-2 overflow-x-hidden overflow-y-auto overscroll-contain scroll-fade-y scrollbar-thin group-data-[collapsible=icon]:[scrollbar-width:none]";

/** Classes for SidebarMenuSub. */
export const sidebarMenuSubClass =
  "mx-3.5 flex min-w-0 translate-x-px rtl:-translate-x-px list-none flex-col gap-1 border-s border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden";

/** Classes for SidebarProvider. */
export const sidebarProviderClass =
  "group/sidebar-wrapper relative flex min-h-svh w-full overflow-x-clip bg-background has-data-[variant=inset]:bg-sidebar [--sidebar-width:16rem] [--sidebar-width-icon:3rem] [--sidebar-width-mobile:min(18rem,85vw)]";

/** SidebarHeader and SidebarFooter, which stay while the content scrolls. */
export const sidebarEdgeClass = "flex flex-col gap-2 p-2";

/** Classes for SidebarGroup. */
export const sidebarGroupClass = "relative flex w-full min-w-0 flex-col p-2";

/** Classes for SidebarGroupContent. */
export const sidebarGroupContentClass = "block w-full text-sm";

/** Classes for SidebarMenu. */
export const sidebarMenuClass = "flex w-full min-w-0 list-none flex-col gap-1";

/** One row, which the parts beside its button follow. */
export const sidebarMenuItemClass = "group/menu-item relative block";

/** Classes for SidebarMenuSkeleton. */
export const sidebarMenuSkeletonClass =
  "flex h-8 items-center gap-2 rounded-md px-2";

/** Classes for SidebarSeparator. */
export const sidebarSeparatorClass = "mx-2 w-auto shrink-0 bg-sidebar-border";
