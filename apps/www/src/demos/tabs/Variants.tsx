import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/ui/tabs";

export function TabsVariantsDemo() {
  return (
    <div className="flex w-48 flex-col gap-6">
      {(["default", "ghost", "line"] as const).map((variant) => (
        <Tabs key={variant} defaultValue="day">
          <TabsList aria-label={`Range, ${variant}`} variant={variant}>
            <TabsTab value="day">Day</TabsTab>
            <TabsTab value="week">Week</TabsTab>
            <TabsTab value="month">Month</TabsTab>
            <TabsIndicator />
          </TabsList>
          <TabsPanel value="day">128 visitors today.</TabsPanel>
          <TabsPanel value="week">1,024 visitors this week.</TabsPanel>
          <TabsPanel value="month">4,210 visitors this month.</TabsPanel>
        </Tabs>
      ))}
    </div>
  );
}
