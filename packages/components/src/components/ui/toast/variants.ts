import { cn } from "@/lib/ui/utils";

/** Where the toasts stack. Only the toasts take presses. */
export const toastRegionClass = cn(
  "pointer-events-none m-4 w-[min(22rem,calc(100vw-2rem))] overflow-visible border-0 bg-transparent p-0",
  "h-(--toast-front-height) data-expanded:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--toast-stack-gap))]",
  "[--toast-stack-gap:calc(var(--spacing)*3)]",
  "*:data-[slot=toast-list]:pointer-events-none *:data-[slot=toast-list]:relative *:data-[slot=toast-list]:m-0 *:data-[slot=toast-list]:size-full *:data-[slot=toast-list]:list-none *:data-[slot=toast-list]:p-0",
);

/** One toast. */
export const toastClass = cn(
  "pointer-events-auto absolute inset-x-0 bottom-0 z-[calc(100-var(--toast-index))] w-full overflow-hidden rounded-2xl select-none in-data-[side=top]:top-0 in-data-[side=top]:bottom-auto",
  // Behind the first they peek out, as tall as it is. Hover or focus spreads them.
  "h-(--toast-height) not-data-front:not-data-expanded:h-(--toast-front-height)",
  "[--y:calc(var(--toast-index)*-1*var(--toast-stack-gap))] data-expanded:[--y:calc(-1*(var(--toast-offset)+var(--toast-index)*var(--toast-stack-gap)))]",
  "in-data-[side=top]:[--y:calc(var(--toast-index)*var(--toast-stack-gap))] in-data-[side=top]:data-expanded:[--y:calc(var(--toast-offset)+var(--toast-index)*var(--toast-stack-gap))]",
  "[translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] [scale:calc(1-var(--toast-index)*0.05)] data-expanded:[scale:1]",
  "transition-[translate,scale,opacity,height] duration-150 ease-in-out data-starting-style:transition-none data-swiping:transition-none",
  // The first slides in from the edge. The others, and those that leave, fade.
  "data-starting-style:data-front:[--y:100%] in-data-[side=top]:data-starting-style:data-front:[--y:-100%] data-starting-style:not-data-front:opacity-0 data-ending-style:opacity-0",
  // One that is swiped away goes on in that direction.
  "data-ending-style:data-[swipe-direction=right]:[translate:calc(var(--toast-swipe-x,0px)+25%)_var(--y)] data-ending-style:data-[swipe-direction=left]:[translate:calc(var(--toast-swipe-x,0px)-25%)_var(--y)]",
  "data-ending-style:data-[swipe-direction=up]:[translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px)-25%)] data-ending-style:data-[swipe-direction=down]:[translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px)+25%)]",
  "motion-reduce:transition-opacity motion-reduce:[scale:1] motion-reduce:not-data-front:not-data-expanded:h-(--toast-height)",
);

/** Holds the icon of the type. */
export const toastIconClass =
  "flex size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4";

/** The second button, which dismisses the toast. */
export const toastCancelClass =
  "order-2 h-7 w-auto border border-input px-2.5 text-foreground before:hidden!";

/** The button of the toast. It drops below the description, so the close button stays beside the title. */
export const toastActionClass = "order-2";

/** The time left. A toast that stays until it is dismissed has none. */
export const toastProgressClass =
  "motion-reduce:animate-none [[data-slot=toast]:not([style*='--toast-duration'])_&]:hidden";
