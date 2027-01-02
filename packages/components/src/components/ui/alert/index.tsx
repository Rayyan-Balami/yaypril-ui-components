import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import {
  type AlertVariant,
  alertActionClass,
  alertDescriptionClass,
  alertTitleClass,
  alertVariants,
} from "./variants";

type AlertProps = ComponentProps<"div"> & {
  /** Visual style. Defaults to "default". */
  variant?: AlertVariant;
};

/** A message that stands out. Screen readers announce it at once; for one that can wait pass `role="status"`. */
function Alert({ variant = "default", className, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(alertTitleClass, className)}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(alertDescriptionClass, className)}
      {...props}
    />
  );
}

/** Buttons or links under the text. */
function AlertAction({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn(alertActionClass, className)}
      {...props}
    />
  );
}

export { Alert, AlertAction, AlertDescription, AlertTitle, alertVariants };
