import {
  TabsIndicator as TabsIndicatorPrimitive,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  Tabs as TabsPrimitive,
  TabsTabIcon as TabsTabIconPrimitive,
  TabsTab as TabsTabPrimitive,
} from "@ui-sdk/react/tabs";
import type { ComponentProps } from "react";
import { itemIconClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import {
  type TabsListVariant,
  tabsClass,
  tabsIndicatorClass,
  tabsListVariants,
  tabsPanelClass,
  tabsTabClass,
} from "./variants";

/** Sections of content, one shown at a time. */
function Tabs<T extends string = string>({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive<T>> & { className?: string }) {
  return <TabsPrimitive<T> {...props} className={cn(tabsClass, className)} />;
}

/** The row of tabs. Name it with `aria-label`. */
function TabsList({
  variant = "default",
  className,
  ...props
}: ComponentProps<typeof TabsListPrimitive> & {
  className?: string;
  /** "default" is a segmented control, "ghost" drops the surface around it and "line" is an underline. */
  variant?: TabsListVariant;
}) {
  return (
    <TabsListPrimitive
      {...props}
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
    />
  );
}

/** A tab. It shows the panel with the same `value`. */
function TabsTab({
  className,
  ...props
}: ComponentProps<typeof TabsTabPrimitive> & { className?: string }) {
  return (
    <TabsTabPrimitive {...props} className={cn(tabsTabClass, className)} />
  );
}

/** Slides to the selected tab. Put it last in the `TabsList`. */
function TabsIndicator({
  className,
  ...props
}: ComponentProps<typeof TabsIndicatorPrimitive> & { className?: string }) {
  return (
    <TabsIndicatorPrimitive
      {...props}
      className={cn(tabsIndicatorClass, className)}
    />
  );
}

/** The content of the tab with the same `value`. */
function TabsPanel({
  className,
  ...props
}: ComponentProps<typeof TabsPanelPrimitive> & { className?: string }) {
  return (
    <TabsPanelPrimitive {...props} className={cn(tabsPanelClass, className)} />
  );
}

/** The icon of a tab. */
function TabsTabIcon({
  className,
  ...props
}: ComponentProps<typeof TabsTabIconPrimitive> & { className?: string }) {
  return (
    <TabsTabIconPrimitive {...props} className={cn(itemIconClass, className)} />
  );
}

export {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabIcon,
  tabsListVariants,
};
