"use client";

import {
  createToaster,
  ToastAction,
  ToastClose as ToastClosePrimitive,
  ToastDescription as ToastDescriptionPrimitive,
  Toast as ToastPrimitive,
  ToastProgress as ToastProgressPrimitive,
  ToastRegion as ToastRegionPrimitive,
  ToastTitle,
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
  toastIconClass,
  toastProgressClass,
  toastRegionClass,
} from "./variants";

/** Where toasts appear. Put one in your layout, then call `toast` from anywhere. */
function Toaster({
  progress = false,
  className,
  ...props
}: Omit<ComponentProps<typeof ToastRegionPrimitive>, "children"> & {
  className?: string;
  /** Shows a bar counting down the time left on each toast. Defaults to false. */
  progress?: boolean;
}) {
  return (
    <ToastRegionPrimitive
      side="bottom"
      align="end"
      aria-label="Notifications"
      {...props}
      className={cn(toastRegionClass, className)}
    >
      {({ type, cancel }) => {
        const icon = toastIcons[type];
        return (
          <Toast>
            <span aria-hidden="true" className={toastIconClass}>
              <Icon name={icon.name} className={icon.class} />
            </span>
            <ToastTitle />
            <ToastDescription />
            <ToastClose />
            {cancel && (
              <ToastClose
                action={cancel.onCancel}
                aria-label={undefined}
                className={toastCancelClass}
              >
                {cancel.label}
              </ToastClose>
            )}
            <ToastAction className={toastActionClass} />
            {progress && <ToastProgress />}
          </Toast>
        );
      }}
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

/** More detail, under the title. */
function ToastDescription({
  className,
  ...props
}: ComponentProps<typeof ToastDescriptionPrimitive> & { className?: string }) {
  return (
    <ToastDescriptionPrimitive
      {...props}
      className={cn("text-sm", className)}
    />
  );
}

/** Dismisses the toast. */
function ToastClose({
  children,
  ...props
}: ComponentProps<typeof ToastClosePrimitive> & { children?: ReactNode }) {
  return (
    <ToastClosePrimitive aria-label="Dismiss notification" {...props}>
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
  ToastDescription,
  Toaster,
  ToastProgress,
  ToastTitle,
  toast,
};
