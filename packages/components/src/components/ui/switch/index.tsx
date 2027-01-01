import {
  Switch as SwitchPrimitive,
  SwitchThumb as SwitchThumbPrimitive,
} from "@ui-sdk/react/switch";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/ui/utils";
import { type SwitchSize, switchClass, switchThumbClass } from "./variants";

/** Turns a setting on or off at once. */
function Switch({
  size = "default",
  className,
  children,
  ...props
}: ComponentProps<typeof SwitchPrimitive> & {
  className?: string;
  children?: ReactNode;
  /** Size of the switch. Defaults to "default". */
  size?: SwitchSize;
}) {
  return (
    <SwitchPrimitive
      {...props}
      data-size={size}
      className={cn(switchClass, className)}
    >
      {children ?? <SwitchThumb />}
    </SwitchPrimitive>
  );
}

/** The pill that moves along the switch. */
function SwitchThumb({
  className,
  ...props
}: ComponentProps<typeof SwitchThumbPrimitive> & { className?: string }) {
  return (
    <SwitchThumbPrimitive
      {...props}
      className={cn(switchThumbClass, className)}
    />
  );
}

export { Switch, SwitchThumb };
