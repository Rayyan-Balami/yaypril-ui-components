import {
  Radio,
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator,
} from "@ui-sdk/react/radio";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import {
  radioGroupClass,
  radioGroupItemClass,
  radioGroupItemDotClass,
} from "./variants";

/** Options of which one can be chosen. */
function RadioGroup<T extends string = string>({
  className,
  ...props
}: ComponentProps<typeof RadioGroupPrimitive<T>> & { className?: string }) {
  return (
    <RadioGroupPrimitive<T>
      {...props}
      className={cn(radioGroupClass, className)}
    />
  );
}

/** One option. Put it in a `Label` with its text. */
function RadioGroupItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Radio> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Radio {...props} className={cn(radioGroupItemClass, className)}>
      {children ?? <RadioGroupItemIndicator />}
    </Radio>
  );
}

/** The dot of the chosen option. Pass children to draw your own. */
function RadioGroupItemIndicator({
  keepMounted = true,
  className,
  children,
  ...props
}: ComponentProps<typeof RadioIndicator> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <RadioIndicator
      {...props}
      keepMounted={keepMounted}
      className={cn("contents", className)}
    >
      {children ?? <Icon name="dot" className={radioGroupItemDotClass} />}
    </RadioIndicator>
  );
}

export { RadioGroup, RadioGroupItem, RadioGroupItemIndicator };
