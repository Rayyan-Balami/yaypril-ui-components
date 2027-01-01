import { popupClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";

/** The panel. With an arrow it cannot cut off what sticks out. */
export const popoverContentClass = cn(
  "z-50 flex max-h-(--available-height) w-72 min-w-40 max-w-[calc(100vw-2rem)] origin-(--transform-origin) rounded-lg flex-col gap-3 p-4 overflow-y-auto overscroll-contain scrollbar-thin has-[>[data-slot=popover-arrow]]:overflow-visible",
  popupClass,
);

/** The title and the description. */
export const popoverHeaderClass = "flex flex-col gap-1";

/** The title. */
export const popoverTitleClass = "text-sm font-semibold tracking-[-0.01em]";

/** What it is about. */
export const popoverDescriptionClass = "text-sm text-muted-foreground";
