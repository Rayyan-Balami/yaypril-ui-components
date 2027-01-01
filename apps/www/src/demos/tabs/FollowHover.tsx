import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/ui/tabs";

export function TabsFollowHoverDemo() {
  return (
    <Tabs defaultValue="home" className="w-fit">
      <TabsList aria-label="Sections" variant="ghost">
        <TabsTab value="home">Home</TabsTab>
        <TabsTab value="activity">Activity</TabsTab>
        <TabsTab value="files">Files</TabsTab>
        <TabsIndicator followHover />
      </TabsList>
      <TabsPanel value="home">Your latest work.</TabsPanel>
      <TabsPanel value="activity">What changed this week.</TabsPanel>
      <TabsPanel value="files">Everything you uploaded.</TabsPanel>
    </Tabs>
  );
}
