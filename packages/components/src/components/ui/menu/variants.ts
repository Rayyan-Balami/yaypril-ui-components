import { listPanelClass, popupClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";

/** The panel of a menu, and of a submenu. */
export const menuContentClass = cn(
  "z-50 flex origin-(--transform-origin) rounded-lg flex-col overflow-hidden has-[>ui-menu-arrow]:overflow-visible",
  popupClass,
  listPanelClass,
  // After listPanelClass, or its anchor width would replace this.
  "min-w-48",
);
