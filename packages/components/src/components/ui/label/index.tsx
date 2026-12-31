import { Label as LabelPrimitive } from "@ui-sdk/react/label";
import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import { labelCursorClass } from "./variants";

/** Names a control: put the control in it, or give both the same id with `htmlFor`. */
function Label({
  className,
  ...props
}: ComponentProps<typeof LabelPrimitive> & { className?: string }) {
  return (
    <LabelPrimitive
      {...props}
      className={cn(
        "text-sm font-medium text-foreground",
        labelCursorClass,
        "peer-disabled:cursor-default peer-disabled:opacity-40",
        className,
      )}
    />
  );
}

export { Label };
