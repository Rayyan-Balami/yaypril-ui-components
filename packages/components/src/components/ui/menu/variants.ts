import { listPopupClass, listScrollerClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";

/** The panel of a menu, and of a submenu. */
export const menuContentClass = cn(
  listPopupClass,
  "min-w-48 has-[>div>[data-slot=menu-arrow]]:overflow-visible",
);

/** Holds the items. An arrow among them sticks out of the panel, so nothing may fade it there. */
export const menuScrollerClass = cn(
  listScrollerClass,
  "has-[>[data-slot=menu-arrow]]:[mask-image:none]",
);

/** The dot of a radio item. With its margin it is as wide as the check, so both share a centre. */
export const menuDotClass = "mx-[4.5px] size-1.75";

/** The keys of an item, at its end. */
export const menuShortcutClass = "ms-auto";

/** An item that opens a submenu. */
export const menuSubTriggerClass = "justify-between";

/** The caret of an item that opens a submenu. */
export const menuSubCaretClass = "text-muted-foreground rtl:-scale-x-100";
