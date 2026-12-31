"use client";

import {
  AlertDialog,
  AlertDialogBackdrop as AlertDialogBackdropPrimitive,
  AlertDialogClose as AlertDialogClosePrimitive,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialogShortcut as AlertDialogShortcutPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
  AlertDialogTrigger as AlertDialogTriggerPrimitive,
} from "@ui-sdk/react/alert-dialog";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { popupShortcutClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import {
  type AlertDialogSize,
  alertDialogBackdropClass,
  alertDialogContentClass,
  alertDialogDescriptionClass,
  alertDialogFooterClass,
  alertDialogHeaderClass,
  alertDialogMediaClass,
  alertDialogTitleClass,
} from "./variants";

/** The button that asks the question. */
function AlertDialogTrigger({
  variant = "secondary",
  size = "default",
  ...props
}: ComponentProps<typeof AlertDialogTriggerPrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <AlertDialogTriggerPrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The dim layer under the panel. */
function AlertDialogBackdrop({
  className,
  ...props
}: ComponentProps<typeof AlertDialogBackdropPrimitive> & {
  className?: string;
}) {
  return (
    <AlertDialogBackdropPrimitive
      {...props}
      className={cn(alertDialogBackdropClass, className)}
    />
  );
}

/** The panel. It opens above the page, and a press outside does not close it. */
function AlertDialogContent({
  size = "default",
  className,
  ...props
}: ComponentProps<typeof AlertDialogContentPrimitive> & {
  className?: string;
  /** "sm" is narrow, with the answers side by side. Defaults to "default". */
  size?: AlertDialogSize;
}) {
  return (
    <AlertDialogContentPrimitive
      {...props}
      data-size={size}
      className={cn(alertDialogContentClass, className)}
    />
  );
}

/** Holds the media, the title and the description. */
function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(alertDialogHeaderClass, className)}
      {...props}
    />
  );
}

/** An icon or a picture that says what the question is about. */
function AlertDialogMedia({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(alertDialogMediaClass, className)}
      {...props}
    />
  );
}

/** The question. */
function AlertDialogTitle({
  className,
  ...props
}: ComponentProps<typeof AlertDialogTitlePrimitive> & { className?: string }) {
  return (
    <AlertDialogTitlePrimitive
      {...props}
      className={cn(alertDialogTitleClass, className)}
    />
  );
}

/** What will happen. */
function AlertDialogDescription({
  className,
  ...props
}: ComponentProps<typeof AlertDialogDescriptionPrimitive> & {
  className?: string;
}) {
  return (
    <AlertDialogDescriptionPrimitive
      {...props}
      className={cn(alertDialogDescriptionClass, className)}
    />
  );
}

/** Holds the answers, the main one last. */
function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(alertDialogFooterClass, className)}
      {...props}
    />
  );
}

/** An answer. The one that agrees has `value="confirm"`, and its `action` can return a promise to wait for. */
function AlertDialogClose({
  variant = "outline",
  size = "default",
  ...props
}: ComponentProps<typeof AlertDialogClosePrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <AlertDialogClosePrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The keys that open the dialog. */
function AlertDialogShortcut({
  className,
  ...props
}: ComponentProps<typeof AlertDialogShortcutPrimitive> & {
  className?: string;
}) {
  return (
    <AlertDialogShortcutPrimitive
      {...props}
      className={cn(popupShortcutClass, className)}
    />
  );
}

export {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
};
