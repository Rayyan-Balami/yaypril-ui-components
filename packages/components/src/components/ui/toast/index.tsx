"use client";

import {
  createToaster,
  ToastAction as ToastActionPrimitive,
  ToastClose as ToastClosePrimitive,
  ToastDescription as ToastDescriptionPrimitive,
  Toast as ToastPrimitive,
  ToastProgress as ToastProgressPrimitive,
  ToastRegion as ToastRegionPrimitive,
  ToastTitle as ToastTitlePrimitive,
  toast,
} from "@ui-sdk/react/toast";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import { toastIcons } from "./icons";
import {
  toastActionClass,
  toastCancelClass,
  toastClass,
  toastCloseClass,
  toastContentClass,
  toastDescriptionClass,
  toastIconClass,
  toastProgressClass,
  toastRegionClass,
  toastTextClass,
  toastTitleClass,
} from "./variants";

/** Where toasts appear. Put one in your layout, then call `toast` from anywhere. */
function Toaster({
  progress = false,
  maxVisible = 8,
  className,
  ...props
}: Omit<ComponentProps<typeof ToastRegionPrimitive>, "children"> & {
  className?: string;
  /** Shows a bar counting down the time left on each toast. Defaults to false. */
  progress?: boolean;
  /** Most toasts at once. Three show, and hover or focus shows the rest. Older ones wait, with their time stopped. Defaults to 8. */
  maxVisible?: number;
}) {
  return (
    <ToastRegionPrimitive
      side="bottom"
      align="end"
      maxVisible={maxVisible}
      aria-label="Notifications"
      {...props}
      className={cn(toastRegionClass, className)}
    >
      {({ type, cancel }) => (
        <Toast>
          <ToastContent>
            <span aria-hidden="true" className={toastIconClass}>
              <Icon key={type} name={toastIcons[type]} />
            </span>
            <div className={toastTextClass}>
              <ToastTitle />
              <ToastDescription />
            </div>
            {cancel && (
              <ToastClose
                action={cancel.onCancel}
                aria-label={undefined}
                className={toastCancelClass}
              >
                {cancel.label}
              </ToastClose>
            )}
            <ToastAction />
            <ToastClose />
            {progress && <ToastProgress />}
          </ToastContent>
        </Toast>
      )}
    </ToastRegionPrimitive>
  );
}

/** One toast. Swipe it to the side of the screen it is on, or press Escape on it, to dismiss it. */
function Toast({
  className,
  ...props
}: ComponentProps<typeof ToastPrimitive> & { className?: string }) {
  return <ToastPrimitive {...props} className={cn(toastClass, className)} />;
}

/** What is in a toast. It fades while the toast is behind another. */
function ToastContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="toast-content"
      className={cn(toastContentClass, className)}
      {...props}
    />
  );
}

/** What happened, in the colour of the type. */
function ToastTitle({
  className,
  ...props
}: ComponentProps<typeof ToastTitlePrimitive> & { className?: string }) {
  return (
    <ToastTitlePrimitive
      {...props}
      className={cn(toastTitleClass, className)}
    />
  );
}

/** More detail, under the title. */
function ToastDescription({
  className,
  ...props
}: ComponentProps<typeof ToastDescriptionPrimitive> & { className?: string }) {
  return (
    <ToastDescriptionPrimitive
      {...props}
      className={cn(toastDescriptionClass, className)}
    />
  );
}

/** Does something about it, then closes the toast. */
function ToastAction({
  className,
  ...props
}: ComponentProps<typeof ToastActionPrimitive> & { className?: string }) {
  return (
    <ToastActionPrimitive
      {...props}
      className={cn(toastActionClass, className)}
    />
  );
}

/** Dismisses the toast. */
function ToastClose({
  className,
  children,
  ...props
}: ComponentProps<typeof ToastClosePrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ToastClosePrimitive
      aria-label="Dismiss notification"
      {...props}
      className={cn(toastCloseClass, className)}
    >
      {children ?? <Icon name="close" />}
    </ToastClosePrimitive>
  );
}

/** A bar that counts down the time left. */
function ToastProgress({
  className,
  ...props
}: ComponentProps<typeof ToastProgressPrimitive> & { className?: string }) {
  return (
    <ToastProgressPrimitive
      {...props}
      className={cn(toastProgressClass, className)}
    />
  );
}

export {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  Toaster,
  ToastProgress,
  ToastTitle,
  toast,
};
