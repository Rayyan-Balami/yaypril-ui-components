import { listPopupClass, listScrollerClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";

/** The panel of a menu, and of a submenu. In a sheet the submenu takes the place of the items, with no panel of its own. */
export const menuContentClass = cn(
  listPopupClass,
  "data-nested:data-[presentation=sheet]:max-h-none data-nested:data-[presentation=sheet]:rounded-none data-nested:data-[presentation=sheet]:border-0 data-nested:data-[presentation=sheet]:shadow-none data-nested:data-[presentation=sheet]:*:p-0",
  "min-w-48 has-[>div>[data-slot=menu-arrow]]:overflow-visible",
);

/** Holds the items. An arrow among them sticks out of the panel, so nothing may fade it there. */
export const menuScrollerClass = cn(
  listScrollerClass,
  "has-[>[data-slot=menu-arrow]]:[mask-image:none]",
);

/** An item. The keys that do the same (`shortcut`) are at its end. */
export const menuItemClass =
  "*:data-[slot=menu-shortcut]:ms-auto *:data-[slot=menu-shortcut]:text-xs *:data-[slot=menu-shortcut]:text-muted-foreground";

/** A checkbox or a radio item, with room for its mark at the start. */
export const menuChoiceItemClass = `${menuItemClass} relative ps-8`;

/** What holds that mark. */
export const menuItemIndicatorClass =
  "absolute start-2 flex data-unchecked:invisible";

/** The dot of a radio item. With its margin it is as wide as the check, so both share a centre. */
export const menuDotClass = "mx-[4.5px] size-1.75";

/** The keys of an item, at its end. */
export const menuShortcutClass = "ms-auto";

/** An item that opens a submenu. In a sheet it is then the way back, with the chevron before it. */
export const menuSubTriggerClass = cn(
  "w-full justify-between whitespace-nowrap not-in-data-[presentation=sheet]:data-open:bg-accent",
  "in-data-[presentation=sheet]:data-open:justify-start in-data-[presentation=sheet]:data-open:font-medium in-data-[presentation=sheet]:data-open:*:last:order-first in-data-[presentation=sheet]:data-open:*:last:-scale-x-100 rtl:in-data-[presentation=sheet]:data-open:*:last:scale-x-100",
);

/** The chevron of an item that opens a submenu. */
export const menuSubChevronClass = "text-muted-foreground rtl:-scale-x-100";
