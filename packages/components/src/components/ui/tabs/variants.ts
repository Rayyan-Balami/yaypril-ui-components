import { cn } from "@/lib/ui/utils";

/** Look of the row of tabs. */
export type TabsListVariant = "default" | "ghost" | "line";

/** The tabs and their panels, one under the other or, when vertical, side by side. */
export const tabsClass =
  "group/tabs flex min-w-0 gap-2 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:gap-4";

// Only the segmented control has a surface.
const tabsListVariant: Record<TabsListVariant, string> = {
  default: "gap-1 rounded-lg border border-border bg-muted p-[3px]",
  ghost: "gap-1 rounded-none border-0 bg-transparent p-0",
  line: "gap-4 rounded-none border-0 bg-transparent p-0 [[data-slot=tabs][data-orientation=vertical]>&]:gap-1",
};

/** The row of tabs. The tabs and the indicator in it read their look from its `data-variant`. */
export function tabsListVariants(
  opts: { variant?: TabsListVariant; class?: string | null } = {},
) {
  const { variant = "default" } = opts;
  return cn(
    "group/tabs-list relative isolate inline-flex w-fit max-w-full",
    "scroll-fade-x overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
    "[[data-slot=tabs][data-orientation=vertical]>&]:flex-col",
    tabsListVariant[variant],
    opts.class,
  );
}

/** One tab. */
export const tabsTabClass = cn(
  "m-0 inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-transparent px-2 text-sm font-medium text-muted-foreground",
  "transition-[color,border-color] motion-reduce:transition-none hover:text-foreground data-selected:text-foreground",
  "outline-none focus-visible:border-border-strong",
  // Until the indicator has a position the tab carries the fill, so it is there before any script runs.
  "group-not-has-data-visible/tabs-list:group-data-[variant=default]/tabs-list:data-selected:border-border group-not-has-data-visible/tabs-list:group-data-[variant=default]/tabs-list:data-selected:bg-card dark:group-not-has-data-visible/tabs-list:group-data-[variant=default]/tabs-list:data-selected:bg-secondary-strong",
  "group-not-has-data-visible/tabs-list:group-data-[variant=ghost]/tabs-list:data-selected:border-border group-not-has-data-visible/tabs-list:group-data-[variant=ghost]/tabs-list:data-selected:bg-accent",
  // With the list's padding and border, as tall as a button.
  "group-data-[variant=default]/tabs-list:h-7",
  // With no bar around it, a tab is as tall and as round as a button.
  "group-data-[variant=ghost]/tabs-list:rounded-lg",
  "group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:px-0",
  // In a column the text lines up, with room for the line at the end.
  "[[data-slot=tabs][data-orientation=vertical]>[data-slot=tabs-list]_&]:justify-start [[data-slot=tabs][data-orientation=vertical]>[data-slot=tabs-list]_&]:group-data-[variant=line]/tabs-list:pe-3",
  "disabled:pointer-events-none disabled:opacity-40 data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg:not([class*='size-'])]:size-4",
);

/** What slides to the selected tab. */
export const tabsIndicatorClass = cn(
  "absolute top-(--active-tab-top) left-(--active-tab-left) -z-10 h-(--active-tab-height) w-(--active-tab-width) rounded-md bg-card dark:group-data-[variant=default]/tabs-list:bg-secondary-strong",
  "shadow-[0_0_0_1px_var(--border)]",
  "not-data-visible:opacity-0",
  // A border sits inside the box: a shadow ring would be cut off where the list has no padding.
  "group-data-[variant=ghost]/tabs-list:rounded-lg group-data-[variant=ghost]/tabs-list:border group-data-[variant=ghost]/tabs-list:border-border group-data-[variant=ghost]/tabs-list:bg-accent group-data-[variant=ghost]/tabs-list:shadow-none",
  "group-data-[variant=line]/tabs-list:top-[calc(var(--active-tab-top)+var(--active-tab-height)-2px)] group-data-[variant=line]/tabs-list:h-0.5 group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:bg-foreground group-data-[variant=line]/tabs-list:shadow-none",
  // In a column the line is beside the tab, on the side of the panel.
  "[[data-slot=tabs][data-orientation=vertical]>[data-slot=tabs-list]_&]:group-data-[variant=line]/tabs-list:top-(--active-tab-top) [[data-slot=tabs][data-orientation=vertical]>[data-slot=tabs-list]_&]:group-data-[variant=line]/tabs-list:left-[calc(var(--active-tab-left)+var(--active-tab-width)-2px)] [[data-slot=tabs][data-orientation=vertical]>[data-slot=tabs-list]_&]:group-data-[variant=line]/tabs-list:h-(--active-tab-height) [[data-slot=tabs][data-orientation=vertical]>[data-slot=tabs-list]_&]:group-data-[variant=line]/tabs-list:w-0.5 rtl:[[data-slot=tabs][data-orientation=vertical]>[data-slot=tabs-list]_&]:group-data-[variant=line]/tabs-list:left-(--active-tab-left)",
  "transition-[top,left,width,height] motion-reduce:transition-none",
);

/** The content of a tab. */
export const tabsPanelClass =
  "p-0! rounded-md text-sm text-foreground outline-offset-2 outline-ring focus-visible:outline-2";
