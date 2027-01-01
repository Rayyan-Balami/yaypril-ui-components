import { cn } from "@/lib/ui/utils";

/** The lightbox: no box of its own, so it can wrap any part of the page. */
export const lightboxClass = "contents";

/** The button around the thumbnail. While its copy is enlarged the original stays in place but invisible. */
export const lightboxTriggerClass = cn(
  "block max-w-full cursor-zoom-in text-start outline-none",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  "data-active:[&>*]:invisible",
);

/** Fades with the content, by data-shown, so it is gone by the time the dialog closes. */
export const lightboxBackdropClass =
  "bg-background/80 opacity-0 duration-300 data-shown:opacity-100";

/** Covers the screen and draws nothing itself: no panel, and no motion of its own. The script handles touch, so the browser must not. */
export const lightboxContentClass =
  "group/lightbox-content z-50 m-0 size-full max-h-none max-w-none touch-none gap-0 overflow-hidden rounded-none border-0 bg-transparent p-0 shadow-none transition-none data-ending-style:scale-100 data-ending-style:opacity-100 data-starting-style:scale-100 data-starting-style:opacity-100";

/** Holds the enlarged copy. It starts at the size and place of the original, and the sidebar makes room by moving it over (--lightbox-inset). */
export const lightboxFrameClass = cn(
  "absolute inset-0 m-auto h-[var(--lightbox-h,0px)] w-[var(--lightbox-w,0px)] select-none empty:hidden",
  "[transform:translate(var(--lightbox-x),var(--lightbox-y))_scale(var(--lightbox-from,1))]",
  "group-data-shown/lightbox-content:[transform:translate(calc(var(--lightbox-slide-x,0px)_+_var(--lightbox-inset,0px)/2),var(--lightbox-slide-y,0px))_scale(var(--lightbox-scale))]",
  "opacity-(--lightbox-fade,1) transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
  "data-instant:transition-none motion-reduce:transition-none",
  "[&>*]:transition-[border-radius,border-width] [&>*]:duration-300 [&>*]:ease-[cubic-bezier(0.2,0,0,1)]",
  "[&>[data-smooth]]:transition-[transform,border-radius,border-width] [&>[data-smooth]]:ease-in",
  "motion-reduce:[&>*]:transition-none",
);

/** Below md the sidebar covers the content, so this dims and blurs what is behind it, like the scrim behind a drawer. */
export const lightboxSidebarBackdropClass = cn(
  "pointer-events-none absolute inset-0 z-5 bg-background/70 opacity-0 backdrop-blur-xs md:hidden",
  "transition-opacity duration-300 motion-reduce:transition-none",
  "[[data-part=content][data-shown]:has([data-slot=lightbox-sidebar][data-open])_&]:pointer-events-auto [[data-part=content][data-shown]:has([data-slot=lightbox-sidebar][data-open])_&]:opacity-100",
);

/** Thumbnails of every item, like a sidebar in a document viewer. */
export const lightboxSidebarClass = cn(
  "absolute inset-y-0 start-0 flex w-44 flex-col gap-2 overflow-y-auto overscroll-contain p-5 pt-20 opacity-0 scroll-fade-y scrollbar-thin max-md:z-10",
  "ltr:-translate-x-full rtl:translate-x-full data-open:translate-x-0",
  "transition-[translate,opacity] duration-300 motion-reduce:transition-none",
  "group-data-shown/lightbox-content:data-open:opacity-100",
);

/** One thumbnail of the sidebar. */
export const lightboxItemTriggerClass =
  "relative h-auto min-h-0 w-full shrink-0 overflow-hidden p-0 data-active:border-secondary-strong data-active:bg-secondary-strong";

/** Controls on the screen fade the moment closing starts, not when the dialog is finally gone. */
const controlClass = cn(
  "absolute opacity-0 transition-opacity motion-reduce:transition-none",
  "group-data-shown/lightbox-content:opacity-100",
);

/** The zoom buttons, stacked on one card. */
export const lightboxToolbarClass = cn(
  controlClass,
  "bottom-5 end-5 flex flex-col rounded-xl bg-card p-1",
);

/** The corner button that opens the sidebar. */
export const lightboxSidebarTriggerClass = cn(
  controlClass,
  "top-5 start-5 z-20 tabular-nums",
);

/** The counter on its own, when there is no sidebar to open. */
export const lightboxCountClass = cn(
  controlClass,
  "start-5 top-5 inline-flex h-9 items-center [&[hidden]]:hidden rounded-lg bg-card px-4 text-sm tabular-nums text-card-foreground",
);

/** The close button. */
export const lightboxCloseTriggerClass = cn(controlClass, "top-5 end-5");

/** The previous and next buttons of a vertical lightbox, stacked on one card. */
export const lightboxNavClass = cn(
  controlClass,
  "end-5 top-1/2 flex -translate-y-1/2 flex-col rounded-xl bg-card p-1",
);

/** The previous button at the side. It steps aside for the sidebar by its width (w-44). Below md the sidebar covers the content, so it stays. */
export const lightboxPrevTriggerClass = cn(
  "absolute start-5 top-1/2 -translate-y-1/2 opacity-0 rtl:[&>svg]:-scale-x-100",
  "md:ltr:group-has-[[data-slot=lightbox-sidebar][data-open]]/lightbox-content:translate-x-44 md:rtl:group-has-[[data-slot=lightbox-sidebar][data-open]]/lightbox-content:-translate-x-44",
  "group-data-shown/lightbox-content:opacity-100",
  "transition-[opacity,translate] [transition-duration:150ms,300ms] motion-reduce:transition-none",
);

/** The next button at the side. */
export const lightboxNextTriggerClass = cn(
  controlClass,
  "top-1/2 end-5 -translate-y-1/2 rtl:[&>svg]:-scale-x-100",
);
