import { cn } from "@/lib/ui/utils";

/** Open and close motion of the dialog panel. web.css draws and places it. */
export const dialogContentClass = cn(
  "rounded-xl wrap-break-word data-[presentation=sheet]:rounded-b-none origin-(--transform-origin) data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:scale-96 data-ending-style:opacity-0",
  "transition-[opacity,scale] motion-reduce:transition-none",
);

/** Blur and fade of the dim layer under `DialogContent`. */
export const dialogBackdropClass = cn(
  "bg-black/50 backdrop-blur-xs data-starting-style:opacity-0 data-ending-style:opacity-0",
  "transition-opacity motion-reduce:transition-none",
);

/** The title and the description. */
export const dialogHeaderClass =
  "flex flex-col gap-2 text-start *:data-[slot=dialog-description]:m-0";

/** The buttons, the main one last. */
export const dialogFooterClass =
  "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end";

/** The title. */
export const dialogTitleClass = "text-lg leading-none";

/** Scrolls a tall dialog over the page. */
export const dialogViewportClass =
  "fixed inset-0 z-50 flex overflow-y-auto overscroll-contain p-4";

/** A panel with a close button. The title leaves room for it, and it stays in the corner in a viewport too. */
export const dialogWithCloseClass =
  "data-viewport:relative *:data-[slot=dialog-header]:pe-8 *:data-[slot=dialog-title]:pe-8";

/** The close button in the corner. */
export const dialogCornerClass = "absolute end-4 top-4";
