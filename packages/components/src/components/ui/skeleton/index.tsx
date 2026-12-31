import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";

/** A placeholder shaped like what is loading. Give it a size. Screen readers skip it. */
function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "block animate-pulse rounded-md bg-muted motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
