"use client";

import {
  MenuArrow as MenuArrowPrimitive,
  MenuCheckboxItem as MenuCheckboxItemPrimitive,
  MenuContent as MenuContentPrimitive,
  MenuContextTrigger,
  MenuGroupLabel as MenuGroupLabelPrimitive,
  MenuGroup as MenuGroupPrimitive,
  MenuItemIcon as MenuItemIconPrimitive,
  MenuItemIndicator as MenuItemIndicatorPrimitive,
  MenuItem as MenuItemPrimitive,
  Menu as MenuPrimitive,
  MenuRadioGroup as MenuRadioGroupPrimitive,
  MenuRadioItem as MenuRadioItemPrimitive,
  MenuSeparator as MenuSeparatorPrimitive,
  MenuShortcut as MenuShortcutPrimitive,
  MenuSub,
  MenuSubContent as MenuSubContentPrimitive,
  MenuSubTrigger as MenuSubTriggerPrimitive,
  MenuTrigger as MenuTriggerPrimitive,
} from "@ui-sdk/react/menu";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  itemIconClass,
  type ListItemVariant,
  listGroupLabelClass,
  listItemVariants,
  listSeparatorClass,
  listStackClass,
  popupArrowClass,
  popupShortcutClass,
} from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import {
  menuChoiceItemClass,
  menuContentClass,
  menuDotClass,
  menuItemClass,
  menuItemIndicatorClass,
  menuScrollerClass,
  menuShortcutClass,
  menuSubChevronClass,
  menuSubTriggerClass,
} from "./variants";

/** Holds the open state. The page stays usable while it is open. */
function Menu(props: ComponentProps<typeof MenuPrimitive>) {
  return <MenuPrimitive modal={false} {...props} />;
}

/** The button that opens it. */
function MenuTrigger({
  variant = "secondary",
  size = "default",
  ...props
}: ComponentProps<typeof MenuTriggerPrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <MenuTriggerPrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The panel. `side` and `align` say where it opens, below the button by default. */
function MenuContent({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuContentPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <MenuContentPrimitive
      side="bottom"
      align="start"
      {...props}
      className={cn(menuContentClass, className)}
    >
      <div className={menuScrollerClass}>{children}</div>
    </MenuContentPrimitive>
  );
}

/** Points at the button. Put it in the content. */
function MenuArrow({
  className,
  ...props
}: ComponentProps<typeof MenuArrowPrimitive> & { className?: string }) {
  return (
    <MenuArrowPrimitive {...props} className={cn(popupArrowClass, className)} />
  );
}

/** An action. Pass a link to `render` to make it one. */
function MenuItem({
  variant = "default",
  className,
  ...props
}: Omit<ComponentProps<typeof MenuItemPrimitive>, "destructive"> & {
  className?: string;
  /** "destructive" is for actions such as delete. Defaults to "default". */
  variant?: ListItemVariant;
}) {
  return (
    <MenuItemPrimitive
      {...props}
      data-variant={variant}
      destructive={variant === "destructive"}
      className={cn(listItemVariants({ variant }), menuItemClass, className)}
    />
  );
}

/** An option that is on or off. */
function MenuCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuCheckboxItemPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <MenuCheckboxItemPrimitive
      {...props}
      className={cn(listItemVariants(), menuChoiceItemClass, className)}
    >
      <MenuItemIndicator />
      {children}
    </MenuCheckboxItemPrimitive>
  );
}

/** One choice of a radio group. */
function MenuRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuRadioItemPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <MenuRadioItemPrimitive
      {...props}
      className={cn(listItemVariants(), menuChoiceItemClass, className)}
    >
      <MenuItemIndicator kind="dot" />
      {children}
    </MenuRadioItemPrimitive>
  );
}

/** Holds radio items, of which one is on. */
function MenuRadioGroup({
  className,
  ...props
}: ComponentProps<typeof MenuRadioGroupPrimitive> & { className?: string }) {
  return (
    <MenuRadioGroupPrimitive
      {...props}
      className={cn(listStackClass, className)}
    />
  );
}

/** Shows that an item is on. Checkbox and radio items have one already. */
function MenuItemIndicator({
  kind = "check",
  className,
  children,
  ...props
}: ComponentProps<typeof MenuItemIndicatorPrimitive> & {
  className?: string;
  children?: ReactNode;
  /** The mark it shows. Defaults to "check". */
  kind?: "check" | "dot";
}) {
  return (
    <MenuItemIndicatorPrimitive
      {...props}
      className={cn(menuItemIndicatorClass, className)}
    >
      {children ?? (
        <Icon
          name={kind}
          className={kind === "dot" ? menuDotClass : undefined}
        />
      )}
    </MenuItemIndicatorPrimitive>
  );
}

/** Holds items that belong together. */
function MenuGroup({
  className,
  ...props
}: ComponentProps<typeof MenuGroupPrimitive> & { className?: string }) {
  return (
    <MenuGroupPrimitive {...props} className={cn(listStackClass, className)} />
  );
}

/** Names a group. */
function MenuGroupLabel({
  className,
  ...props
}: ComponentProps<typeof MenuGroupLabelPrimitive> & { className?: string }) {
  return (
    <MenuGroupLabelPrimitive
      {...props}
      className={cn(listGroupLabelClass, className)}
    />
  );
}

/** A line between items. */
function MenuSeparator({
  className,
  ...props
}: ComponentProps<typeof MenuSeparatorPrimitive> & { className?: string }) {
  return (
    <MenuSeparatorPrimitive
      {...props}
      className={cn(listSeparatorClass, className)}
    />
  );
}

/** Text at the end of an item, such as its keys. */
function MenuShortcut({
  className,
  ...props
}: ComponentProps<typeof MenuShortcutPrimitive> & { className?: string }) {
  return (
    <MenuShortcutPrimitive
      {...props}
      className={cn(popupShortcutClass, menuShortcutClass, className)}
    />
  );
}

/** The item that opens a submenu. */
function MenuSubTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuSubTriggerPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <MenuSubTriggerPrimitive
      {...props}
      className={cn(listItemVariants(), menuSubTriggerClass, className)}
    >
      {children}
      <Icon name="chevron-right" className={menuSubChevronClass} />
    </MenuSubTriggerPrimitive>
  );
}

/** The panel of a submenu. */
function MenuSubContent({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuSubContentPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <MenuSubContentPrimitive
      side="right"
      align="start"
      {...props}
      className={cn(menuContentClass, className)}
    >
      <div className={menuScrollerClass}>{children}</div>
    </MenuSubContentPrimitive>
  );
}

/** The icon of an item. */
function MenuItemIcon({
  className,
  ...props
}: ComponentProps<typeof MenuItemIconPrimitive> & { className?: string }) {
  return (
    <MenuItemIconPrimitive
      {...props}
      className={cn(itemIconClass, className)}
    />
  );
}

export {
  Menu,
  MenuArrow,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
};
