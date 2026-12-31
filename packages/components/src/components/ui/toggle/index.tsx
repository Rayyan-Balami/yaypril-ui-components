import {
  ToggleGroup as ToggleGroupPrimitive,
  ToggleIcon as ToggleIconPrimitive,
  Toggle as TogglePrimitive,
} from "@ui-sdk/react/toggle";
import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleGroupClass,
  toggleGroupSpacingClass,
  toggleVariants,
} from "./variants";

/** A button that stays pressed. In a `ToggleGroup` give it a `value`. */
function Toggle({
  variant = "default",
  size = "default",
  className,
  ...props
}: ComponentProps<typeof TogglePrimitive> & {
  className?: string;
  /** "outline" has a border. In a group, set it on the group. Defaults to "default". */
  variant?: ToggleVariant;
  /** Height and padding. In a group, set it on the group. Defaults to "default". */
  size?: ToggleSize;
}) {
  return (
    <TogglePrimitive
      {...props}
      data-variant={variant}
      data-size={size}
      className={cn(toggleVariants({ variant, size }), className)}
    />
  );
}

/** The icon of a toggle, hidden from screen readers. `mirror` flips it in right-to-left text. */
function ToggleIcon({
  className,
  ...props
}: ComponentProps<typeof ToggleIconPrimitive> & { className?: string }) {
  return (
    <ToggleIconPrimitive {...props} className={cn("contents", className)} />
  );
}

/** Toggles that share one value, which is always an array, and one look. */
function ToggleGroup({
  variant = "default",
  size = "default",
  spacing = 2,
  className,
  ...props
}: ComponentProps<typeof ToggleGroupPrimitive> & {
  className?: string;
  /** The look of every toggle in the group. Defaults to "default". */
  variant?: ToggleVariant;
  /** Height and padding of every toggle in the group. Defaults to "default". */
  size?: ToggleSize;
  /** The room between the toggles. With 0 they are joined into one bar. Defaults to 2. */
  spacing?: 0 | 1 | 2;
}) {
  return (
    <ToggleGroupPrimitive
      {...props}
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      className={cn(
        toggleGroupClass,
        toggleGroupSpacingClass[spacing],
        className,
      )}
    />
  );
}

export { Toggle, ToggleGroup, ToggleIcon, toggleVariants };
