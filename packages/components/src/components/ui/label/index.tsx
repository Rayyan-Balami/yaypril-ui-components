import { Label as LabelPrimitive } from "@ui-sdk/react/label";
import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import { labelClass } from "./variants";

/** Names a control: put the control in it, or give both the same id with `htmlFor`. */
function Label({
  className,
  ...props
}: ComponentProps<typeof LabelPrimitive> & { className?: string }) {
  return <LabelPrimitive {...props} className={cn(labelClass, className)} />;
}

export { Label };
