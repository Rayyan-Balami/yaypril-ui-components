"use client";

import {
  Popover,
  PopoverArrow as PopoverArrowPrimitive,
  PopoverClose as PopoverClosePrimitive,
  PopoverContent as PopoverContentPrimitive,
  PopoverDescription as PopoverDescriptionPrimitive,
  PopoverShortcut as PopoverShortcutPrimitive,
  PopoverTitle as PopoverTitlePrimitive,
  PopoverTrigger as PopoverTriggerPrimitive,
} from "@ui-sdk/react/popover";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { popupArrowClass, popupShortcutClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import {
  popoverContentClass,
  popoverDescriptionClass,
  popoverHeaderClass,
  popoverTitleClass,
} from "./variants";

/** The button that opens and closes it. */
function PopoverTrigger({
  variant = "secondary",
  size = "default",
  ...props
}: ComponentProps<typeof PopoverTriggerPrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <PopoverTriggerPrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The panel. `side` and `align` say where it opens, below the button by default. */
function PopoverContent({
  className,
  ...props
}: ComponentProps<typeof PopoverContentPrimitive> & { className?: string }) {
  return (
    <PopoverContentPrimitive
      side="bottom"
      align="center"
      {...props}
      className={cn(popoverContentClass, className)}
    />
  );
}

/** Points at the button. Put it in the content. */
function PopoverArrow({
  className,
  ...props
}: ComponentProps<typeof PopoverArrowPrimitive> & { className?: string }) {
  return (
    <PopoverArrowPrimitive
      {...props}
      className={cn(popupArrowClass, className)}
    />
  );
}

/** Holds the title and the description. */
function PopoverHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn(popoverHeaderClass, className)}
      {...props}
    />
  );
}

/** Names the panel. */
function PopoverTitle({
  className,
  ...props
}: ComponentProps<typeof PopoverTitlePrimitive> & { className?: string }) {
  return (
    <PopoverTitlePrimitive
      {...props}
      className={cn(popoverTitleClass, className)}
    />
  );
}

/** Says what it is about. */
function PopoverDescription({
  className,
  ...props
}: ComponentProps<typeof PopoverDescriptionPrimitive> & {
  className?: string;
}) {
  return (
    <PopoverDescriptionPrimitive
      {...props}
      className={cn(popoverDescriptionClass, className)}
    />
  );
}

/** A button that closes it. */
function PopoverClose({
  variant = "ghost",
  size = "sm",
  ...props
}: ComponentProps<typeof PopoverClosePrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <PopoverClosePrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The keys that open it. */
function PopoverShortcut({
  className,
  ...props
}: ComponentProps<typeof PopoverShortcutPrimitive> & { className?: string }) {
  return (
    <PopoverShortcutPrimitive
      {...props}
      className={cn(popupShortcutClass, className)}
    />
  );
}

export {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
};
