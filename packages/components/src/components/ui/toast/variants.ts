import { touchTargetClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** Where the toasts stack. Only the toasts take presses, and the gaps between them while it is spread out, so it stays that way. */
export const toastRegionClass = cn(
  "pointer-events-none fixed inset-auto z-60 data-expanded:pointer-events-auto data-[align=end]:end-0 data-[align=start]:start-0 data-[side=bottom]:bottom-0 data-[side=top]:top-0 data-[align=center]:left-1/2 data-[align=center]:mx-0 data-[align=center]:-translate-x-1/2 m-4 w-[min(24rem,calc(100vw-2rem))] sm:w-88 overflow-visible border-0 bg-transparent p-0",
  "h-(--toast-front-height) data-expanded:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--toast-stack-gap))]",
  "[--toast-stack-gap:calc(var(--spacing)*3)]",
  "*:data-[slot=toast-list]:pointer-events-none *:data-[slot=toast-list]:relative *:data-[slot=toast-list]:m-0 *:data-[slot=toast-list]:size-full *:data-[slot=toast-list]:list-none *:data-[slot=toast-list]:p-0",
);

/** One toast. `--away` points into the screen: up from the bottom, down from the top. */
export const toastClass = cn(
  "pointer-events-auto absolute block inset-x-0 bottom-0 z-[calc(100-var(--toast-index))] w-full origin-bottom overflow-hidden rounded-xl border border-border bg-card p-0 text-sm/normal text-card-foreground shadow-none select-none [--away:-1]",
  "in-data-[side=top]:top-0 in-data-[side=top]:bottom-auto in-data-[side=top]:origin-top in-data-[side=top]:[--away:1]",
  // One colour says the type: the icon, the title and the button take it. Without a type they are neutral.
  "[--tone:var(--foreground)] [--tint:var(--secondary)] not-data-[type=default]:not-data-[type=loading]:[--tint:color-mix(in_oklab,var(--tone)_10%,transparent)]",
  "data-[type=success]:[--tone:var(--color-emerald-700)] data-[type=info]:[--tone:var(--color-blue-700)] data-[type=warning]:[--tone:var(--color-amber-700)] data-[type=error]:[--tone:var(--destructive)]",
  "dark:data-[type=success]:[--tone:var(--color-emerald-400)] dark:data-[type=info]:[--tone:var(--color-blue-400)] dark:data-[type=warning]:[--tone:var(--color-amber-400)]",
  // Two peek out behind the first, smaller and as tall as it is. What is in them is unseen, and so are older ones. Hover or focus spreads them all.
  "[--behind:min(var(--toast-index),2)] opacity-(--seen) [--seen:calc(3-var(--toast-index))] data-expanded:[--seen:1]",
  "h-(--toast-height) not-data-front:not-data-expanded:h-(--toast-front-height)",
  "[--shrink:calc(var(--behind)*0.1)] [--y:calc(var(--away)*(var(--behind)*var(--toast-stack-gap)+var(--shrink)*var(--toast-front-height)))]",
  "data-expanded:[--shrink:0] data-expanded:[--y:calc(var(--away)*(var(--toast-offset)+var(--toast-index)*var(--toast-stack-gap)))]",
  "[translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] [scale:calc(1-var(--shrink))]",
  "[transition:translate_500ms_cubic-bezier(0.22,1,0.36,1),scale_500ms_cubic-bezier(0.22,1,0.36,1),opacity_300ms,height_150ms] data-starting-style:transition-none data-swiping:transition-none",
  // The first slides in from the edge. Others that come back into view fade in.
  "motion-safe:data-starting-style:data-front:[--y:calc(var(--away)*-150%)] data-starting-style:not-data-front:opacity-0",
  // One that leaves fades. The first also slides to the edge, over the one that takes its place.
  "data-ending-style:opacity-0 motion-safe:data-ending-style:[transition:translate_400ms_ease,opacity_300ms_ease]",
  "data-ending-style:data-front:z-101 motion-safe:data-ending-style:data-front:[--y:calc(var(--away)*-100%)]",
  // One that is swiped away goes on in that direction.
  "data-ending-style:data-[swipe-direction=right]:[translate:calc(var(--toast-swipe-x,0px)+150%)_var(--y)] data-ending-style:data-[swipe-direction=left]:[translate:calc(var(--toast-swipe-x,0px)-150%)_var(--y)]",
  "data-ending-style:data-[swipe-direction=up]:[translate:0_calc(var(--toast-swipe-y,0px)-150%)] data-ending-style:data-[swipe-direction=down]:[translate:0_calc(var(--toast-swipe-y,0px)+150%)]",
  "motion-reduce:[transition:opacity_150ms] motion-reduce:data-starting-style:opacity-0",
);

/** What is in a toast. It fades as the toast goes behind another, and back as it comes to the front. */
export const toastContentClass =
  "flex size-full items-center gap-3 p-3 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] in-[[data-slot=toast]:not([data-front],[data-expanded])]:opacity-0";

/** A soft circle. The icon in it springs in, and does again when the type changes. */
export const toastIconClass = cn(
  "grid size-7 shrink-0 place-items-center rounded-full bg-(--tint) text-(--tone) in-data-[type=default]:text-muted-foreground in-data-[type=loading]:text-muted-foreground",
  "in-data-[type=loading]:[&_svg]:animate-spin motion-reduce:[&_svg]:animate-none!",
  "[&_svg]:transition-[scale,opacity] [&_svg]:delay-100 [&_svg]:duration-400 [&_svg]:ease-[cubic-bezier(0.34,1.56,0.64,1)] [&_svg]:starting:scale-25 [&_svg]:starting:opacity-0 motion-reduce:[&_svg]:transition-none [&_svg:not([class*='size-'])]:size-4",
);

/** The title over the description. */
export const toastTextClass =
  "grid min-w-0 flex-1 transition-[opacity,translate,filter] duration-300 ease-out starting:translate-y-1 starting:opacity-0 starting:blur-xs motion-reduce:transition-none";

/** The title. */
export const toastTitleClass = "text-sm font-medium text-(--tone)";

/** More detail. */
export const toastDescriptionClass = "text-sm text-muted-foreground";

/** The button of the toast. */
export const toastActionClass = cn(
  touchTargetClass,
  "inline-flex h-7 shrink-0 cursor-pointer outline-ring focus-visible:outline-2 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-0 bg-(--tint) px-3 text-xs font-medium text-(--tone) hover:bg-(--tone)/15",
);

/** The button that dismisses it, with an icon or your own words. */
export const toastCloseClass = cn(
  touchTargetClass,
  "inline-flex size-7 shrink-0 cursor-pointer outline-ring focus-visible:outline-2 items-center justify-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:bg-foreground/8 hover:text-foreground",
);

/** A second button with words, which dismisses it. */
export const toastCancelClass = cn(
  toastCloseClass,
  "h-7 w-auto px-3 text-xs font-medium",
);

/** The time left. A toast that stays until it is dismissed has none. */
export const toastProgressClass =
  "absolute start-0 bottom-0 h-0.5 w-full animate-toast-progress bg-(--tone) data-paused:[animation-play-state:paused] motion-reduce:animate-none [[data-slot=toast]:not([style*='--toast-duration'])_&]:hidden";
