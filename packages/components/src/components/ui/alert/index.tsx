import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import { type AlertVariant, alertVariants } from "./variants";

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
      className={cn("font-medium leading-snug", className)}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-muted-foreground [&_p]:leading-relaxed", className)}
      {...props}
    />
  );
}

/** Buttons or links under the text. */
function AlertAction({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("mt-2 flex gap-2", className)}
      {...props}
    />
  );
}

export { Alert, AlertAction, AlertDescription, AlertTitle, alertVariants };
