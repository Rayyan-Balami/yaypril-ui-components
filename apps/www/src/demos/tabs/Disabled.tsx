import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/ui/tabs";

export function TabsDisabledDemo() {
  return (
    <Tabs defaultValue="overview" className="w-fit">
      <TabsList aria-label="Project">
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="billing" disabled>
          Billing
        </TabsTab>
        <TabsTab value="members">Members</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="overview">Billing is not open yet.</TabsPanel>
      <TabsPanel value="billing">Plan and invoices.</TabsPanel>
      <TabsPanel value="members">Three people can edit.</TabsPanel>
    </Tabs>
  );
}
