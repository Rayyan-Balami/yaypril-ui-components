import { Separator as SeparatorPrimitive } from "@ui-sdk/react/separator";
import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import { separatorClass } from "./variants";

/** A thin line between two things, across or, with `orientation="vertical"`, down. */
function Separator({
  orientation = "horizontal",
  className,
  ...props
}: ComponentProps<typeof SeparatorPrimitive> & { className?: string }) {
  return (
    <SeparatorPrimitive
      {...props}
      orientation={orientation}
      className={cn(separatorClass[orientation], className)}
    />
  );
}

export { Separator };
