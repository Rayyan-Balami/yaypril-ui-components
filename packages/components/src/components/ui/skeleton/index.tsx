import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import { skeletonClass } from "./variants";

/** A placeholder shaped like what is loading. Give it a size. Screen readers skip it. */
function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(skeletonClass, className)}
      {...props}
    />
  );
}

export { Skeleton };
