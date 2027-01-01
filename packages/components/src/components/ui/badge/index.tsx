import {
  mergeProps,
  type RenderProp,
  renderElement,
} from "@ui-sdk/react/primitive";
import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import { type BadgeVariant, badgeVariants } from "./variants";

type BadgeProps = ComponentProps<"span"> & {
  /** Visual style. Defaults to "default". */
  variant?: BadgeVariant;
  /** What to draw in place of the `<span>`, such as an `<a>`. */
  render?: RenderProp;
};

/** A small label. For a link, pass an `<a>` to `render`. */
function Badge({
  variant = "default",
  className,
  render,
  ...props
}: BadgeProps) {
  return renderElement(
    "span",
    mergeProps(
      {
        "data-slot": "badge",
        "data-variant": variant,
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
  );
}

export { Badge, badgeVariants };
