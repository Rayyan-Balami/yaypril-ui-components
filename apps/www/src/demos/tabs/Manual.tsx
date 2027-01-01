import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/ui/tabs";

export function TabsManualDemo() {
  return (
    <Tabs
      defaultValue="summary"
      activation="manual"
      loop={false}
      className="w-fit"
    >
      <TabsList aria-label="Report">
        <TabsTab value="summary">Summary</TabsTab>
        <TabsTab value="traffic">Traffic</TabsTab>
        <TabsTab value="sales">Sales</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="summary">The month in short.</TabsPanel>
      <TabsPanel value="traffic">Where visitors came from.</TabsPanel>
      <TabsPanel value="sales">What people bought.</TabsPanel>
    </Tabs>
  );
}
