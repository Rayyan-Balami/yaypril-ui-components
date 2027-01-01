import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea";
import type { ComponentProps } from "react";
import {
  type FieldSize,
  fieldAreaSizeClass,
  fieldControlClass,
  fieldFocusClass,
} from "@/components/ui/field/variants";
import { cn } from "@/lib/ui/utils";

/** Several lines of text. In a `Field` it takes its name, its description and its error from there. */
function Textarea({
  size = "default",
  className,
  ...props
}: ComponentProps<typeof TextareaPrimitive> & {
  className?: string;
  /** Padding and text size of the field. Defaults to "default". */
  size?: FieldSize;
}) {
  return (
    <TextareaPrimitive
      {...props}
      data-size={size}
      className={cn(
        fieldControlClass,
        fieldFocusClass,
        "resize-none",
        fieldAreaSizeClass[size],
        className,
      )}
    />
  );
}

export { Textarea };
