import {
  CheckboxGroup as CheckboxGroupPrimitive,
  CheckboxIndicator as CheckboxIndicatorPrimitive,
  Checkbox as CheckboxPrimitive,
} from "@ui-sdk/react/checkbox";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import {
  checkboxCheckClass,
  checkboxClass,
  checkboxGroupClass,
  checkboxIndicatorClass,
  checkboxMixedClass,
} from "./variants";

/** Turns an option on or off. In a `CheckboxGroup` give it a `value`, or `parent` to be the one for all. */
function Checkbox({
  className,
  children,
  ...props
}: ComponentProps<typeof CheckboxPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <CheckboxPrimitive {...props} className={cn(checkboxClass, className)}>
      {children ?? <CheckboxIndicator />}
    </CheckboxPrimitive>
  );
}

/** The check, or a line while the box is mixed. Pass children to draw your own. */
function CheckboxIndicator({
  keepMounted = true,
  className,
  children,
  ...props
}: ComponentProps<typeof CheckboxIndicatorPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <CheckboxIndicatorPrimitive
      {...props}
      keepMounted={keepMounted}
      className={cn(checkboxIndicatorClass, className)}
    >
      {children ?? (
        <>
          <Icon name="check" className={checkboxCheckClass} />
          <Icon name="minus" className={checkboxMixedClass} />
        </>
      )}
    </CheckboxIndicatorPrimitive>
  );
}

/** Checkboxes that share one value, an array of the checked ones. */
function CheckboxGroup<T extends string = string>({
  className,
  ...props
}: ComponentProps<typeof CheckboxGroupPrimitive<T>> & { className?: string }) {
  return (
    <CheckboxGroupPrimitive<T>
      {...props}
      className={cn(checkboxGroupClass, className)}
    />
  );
}

export { Checkbox, CheckboxGroup, CheckboxIndicator };
