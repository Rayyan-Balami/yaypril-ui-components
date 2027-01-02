"use client";

import {
  Drawer,
  DrawerBackdrop as DrawerBackdropPrimitive,
  DrawerClose as DrawerClosePrimitive,
  DrawerContent as DrawerContentPrimitive,
  DrawerDescription as DrawerDescriptionPrimitive,
  DrawerHandle as DrawerHandlePrimitive,
  DrawerOutlet,
  DrawerShortcut as DrawerShortcutPrimitive,
  DrawerTitle as DrawerTitlePrimitive,
  DrawerTrigger as DrawerTriggerPrimitive,
} from "@ui-sdk/react/drawer";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { popupShortcutClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import {
  type DrawerVariant,
  drawerBackdropClass,
  drawerBarClass,
  drawerContentVariants,
  drawerDescriptionClass,
  drawerFooterClass,
  drawerGripClass,
  drawerHandleBarClass,
  drawerHandleClass,
  drawerHeaderClass,
  drawerTitleClass,
} from "./variants";

/** The button that opens the drawer. */
function DrawerTrigger({
  variant = "secondary",
  size = "default",
  ...props
}: ComponentProps<typeof DrawerTriggerPrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <DrawerTriggerPrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The dim layer under the drawer. */
function DrawerBackdrop({
  className,
  ...props
}: ComponentProps<typeof DrawerBackdropPrimitive> & { className?: string }) {
  return (
    <DrawerBackdropPrimitive
      {...props}
      className={cn(drawerBackdropClass, className)}
    />
  );
}

/** The panel. It comes from the `side` of its `Drawer`, the bottom by default. */
function DrawerContent({
  variant = "default",
  className,
  ...props
}: ComponentProps<typeof DrawerContentPrimitive> & {
  className?: string;
  /** "floating" keeps a gap between the panel and the edges of the screen. Defaults to "default". */
  variant?: DrawerVariant;
}) {
  return (
    <DrawerContentPrimitive
      {...props}
      data-variant={variant}
      className={cn(drawerContentVariants({ variant }), className)}
    />
  );
}

/** Moves the drawer between its snap points. With only one, use `DrawerGrip`. */
function DrawerHandle({
  className,
  ...props
}: Omit<ComponentProps<typeof DrawerHandlePrimitive>, "children"> & {
  className?: string;
}) {
  return (
    <DrawerHandlePrimitive
      aria-label="Resize"
      {...props}
      className={cn(drawerHandleClass, className)}
    >
      <span className={drawerHandleBarClass} />
    </DrawerHandlePrimitive>
  );
}

/** A bar that shows the drawer can be dragged. It does nothing itself: `DrawerHandle` does. */
function DrawerGrip({
  className,
  ...props
}: Omit<ComponentProps<"div">, "children">) {
  return (
    <div
      data-slot="drawer-grip"
      aria-hidden="true"
      className={cn(drawerGripClass, className)}
      {...props}
    >
      <span className={drawerBarClass} />
    </div>
  );
}

/** Holds the title and the description. */
function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(drawerHeaderClass, className)}
      {...props}
    />
  );
}

/** The name of the drawer. */
function DrawerTitle({
  className,
  ...props
}: ComponentProps<typeof DrawerTitlePrimitive> & { className?: string }) {
  return (
    <DrawerTitlePrimitive
      {...props}
      className={cn(drawerTitleClass, className)}
    />
  );
}

/** Holds the buttons, the main one first. It stays at the end of a tall drawer. */
function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(drawerFooterClass, className)}
      {...props}
    />
  );
}

/** Closes the drawer. Its `action` can return a promise to wait for. */
function DrawerClose({
  variant = "ghost",
  size = "default",
  ...props
}: ComponentProps<typeof DrawerClosePrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <DrawerClosePrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The keys that open the drawer. */
function DrawerShortcut({
  className,
  ...props
}: ComponentProps<typeof DrawerShortcutPrimitive> & { className?: string }) {
  return (
    <DrawerShortcutPrimitive
      {...props}
      className={cn(popupShortcutClass, className)}
    />
  );
}

/** What it is about. */
function DrawerDescription({
  className,
  ...props
}: ComponentProps<typeof DrawerDescriptionPrimitive> & { className?: string }) {
  return (
    <DrawerDescriptionPrimitive
      {...props}
      className={cn(drawerDescriptionClass, className)}
    />
  );
}

export {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHandle,
  DrawerHeader,
  DrawerOutlet,
  DrawerShortcut,
  DrawerTitle,
  DrawerTrigger,
};
