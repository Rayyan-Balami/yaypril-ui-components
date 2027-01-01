"use client";

import {
  Dialog,
  DialogBackdrop as DialogBackdropPrimitive,
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  DialogShortcut as DialogShortcutPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
  DialogViewport as DialogViewportPrimitive,
} from "@ui-sdk/react/dialog";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { popupShortcutClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import {
  dialogBackdropClass,
  dialogContentClass,
  dialogCornerClass,
  dialogDescriptionClass,
  dialogFooterClass,
  dialogHeaderClass,
  dialogTitleClass,
  dialogViewportClass,
  dialogWithCloseClass,
} from "./variants";

/** The button that opens it. */
function DialogTrigger({
  variant = "secondary",
  size = "default",
  ...props
}: ComponentProps<typeof DialogTriggerPrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <DialogTriggerPrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The dim layer under the window. */
function DialogBackdrop({
  className,
  ...props
}: ComponentProps<typeof DialogBackdropPrimitive> & { className?: string }) {
  return (
    <DialogBackdropPrimitive
      {...props}
      className={cn(dialogBackdropClass, className)}
    />
  );
}

/** Put the content in it to let a tall dialog scroll over the page. */
function DialogViewport({
  className,
  ...props
}: ComponentProps<typeof DialogViewportPrimitive> & { className?: string }) {
  return (
    <DialogViewportPrimitive
      {...props}
      className={cn(dialogViewportClass, className)}
    />
  );
}

/** The window. Give it a `DialogTitle`. */
function DialogContent({
  showCloseButton = false,
  className,
  children,
  ...props
}: ComponentProps<typeof DialogContentPrimitive> & {
  className?: string;
  /** Shows a close button in the top corner. Defaults to false. */
  showCloseButton?: boolean;
}) {
  return (
    <DialogContentPrimitive
      {...props}
      className={cn(
        dialogContentClass,
        showCloseButton && dialogWithCloseClass,
        className,
      )}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          {showCloseButton && (
            <DialogClose
              size="icon-sm"
              aria-label="Close"
              className={dialogCornerClass}
            >
              <Icon name="close" />
            </DialogClose>
          )}
        </>
      )}
    </DialogContentPrimitive>
  );
}

/** Holds the title and the description. */
function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(dialogHeaderClass, className)}
      {...props}
    />
  );
}

/** Names the dialog. */
function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof DialogTitlePrimitive> & { className?: string }) {
  return (
    <DialogTitlePrimitive
      {...props}
      className={cn(dialogTitleClass, className)}
    />
  );
}

/** Holds the buttons, the main one last. */
function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(dialogFooterClass, className)}
      {...props}
    />
  );
}

/** A button that closes it. It can wait for a promise that its `action` returns. */
function DialogClose({
  variant = "ghost",
  size = "default",
  ...props
}: ComponentProps<typeof DialogClosePrimitive> &
  Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <DialogClosePrimitive
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

/** The keys that open it. */
function DialogShortcut({
  className,
  ...props
}: ComponentProps<typeof DialogShortcutPrimitive> & { className?: string }) {
  return (
    <DialogShortcutPrimitive
      {...props}
      className={cn(popupShortcutClass, className)}
    />
  );
}

/** What it is about. */
function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof DialogDescriptionPrimitive> & { className?: string }) {
  return (
    <DialogDescriptionPrimitive
      {...props}
      className={cn(dialogDescriptionClass, className)}
    />
  );
}

export {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
};
