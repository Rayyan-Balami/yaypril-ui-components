import { backdropClass, dialogPanelClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";

/** The panel. In a viewport it is as tall as what is in it, and the viewport scrolls. */
export const dialogContentClass = cn(
  dialogPanelClass,
  "data-viewport:data-[presentation=dialog]:static data-viewport:data-[presentation=dialog]:max-h-none data-viewport:data-[presentation=dialog]:flex-none data-viewport:data-[presentation=dialog]:overflow-y-visible",
);

/** Blur and fade of the dim layer under `DialogContent`. */
export const dialogBackdropClass = cn(
  backdropClass,
  "data-starting-style:opacity-0 data-ending-style:opacity-0",
  "transition-opacity motion-reduce:transition-none",
);

/** The title and the description. */
export const dialogHeaderClass =
  "flex flex-col gap-2 text-start *:data-[slot=dialog-description]:m-0";

/** The buttons, the main one last. */
export const dialogFooterClass =
  "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end";

/** The title. */
export const dialogTitleClass = "text-lg leading-none font-semibold";

/** What it is about. Outside a header it sits closer to the title. */
export const dialogDescriptionClass = "-mt-2 text-muted-foreground";

/** Scrolls a tall dialog over the page. */
export const dialogViewportClass =
  "fixed inset-0 z-50 flex overflow-y-auto overscroll-contain p-4";

/** A panel with a close button. The title leaves room for it, and it stays in the corner in a viewport too. */
export const dialogWithCloseClass =
  "data-viewport:data-[presentation=dialog]:relative *:data-[slot=dialog-header]:pe-8 *:data-[slot=dialog-title]:pe-8";

/** The close button in the corner. */
export const dialogCornerClass = "absolute end-4 top-4";
