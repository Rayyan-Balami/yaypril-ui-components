import type { ComponentProps } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import { spinnerClass, spinnerIconClass } from "./variants";

/** A turning icon for work in progress. Its size and colour come from classes. */
function Spinner({
  "aria-label": ariaLabel = "Loading",
  className,
  ...props
}: Omit<ComponentProps<"span">, "children"> & {
  /** What a screen reader says. Defaults to "Loading". */
  "aria-label"?: string;
}) {
  return (
    <span
      data-slot="spinner"
      role="status"
      className={cn(spinnerClass, className)}
      {...props}
    >
      <Icon name="spinner" className={spinnerIconClass} />
      <span className="sr-only">{ariaLabel}</span>
    </span>
  );
}

export { Spinner };
