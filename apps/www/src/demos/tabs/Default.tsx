import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/ui/tabs";

export function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="w-fit">
      <TabsList aria-label="Settings">
        <TabsTab value="account">Account</TabsTab>
        <TabsTab value="password">Password</TabsTab>
        <TabsTab value="notifications">Notifications</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="account">Change your name and email.</TabsPanel>
      <TabsPanel value="password">Choose a new password.</TabsPanel>
      <TabsPanel value="notifications">Pick what we email you about.</TabsPanel>
    </Tabs>
  );
}
