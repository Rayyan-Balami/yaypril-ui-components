import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/ui/tabs";

export function TabsVerticalDemo() {
  return (
    <div className="flex w-72 max-w-full flex-col gap-8">
      <Tabs defaultValue="general" orientation="vertical" className="w-full">
        <TabsList aria-label="Preferences">
          <TabsTab value="general">General</TabsTab>
          <TabsTab value="security">Security</TabsTab>
          <TabsTab value="billing">Billing</TabsTab>
          <TabsIndicator />
        </TabsList>
        <TabsPanel value="general">Language and time zone.</TabsPanel>
        <TabsPanel value="security">Password and sign-in.</TabsPanel>
        <TabsPanel value="billing">Plan and invoices.</TabsPanel>
      </Tabs>
      <Tabs defaultValue="general" orientation="vertical" className="w-full">
        <TabsList variant="line" aria-label="Preferences">
          <TabsTab value="general">General</TabsTab>
          <TabsTab value="security">Security</TabsTab>
          <TabsTab value="billing">Billing</TabsTab>
          <TabsIndicator />
        </TabsList>
        <TabsPanel value="general">Language and time zone.</TabsPanel>
        <TabsPanel value="security">Password and sign-in.</TabsPanel>
        <TabsPanel value="billing">Plan and invoices.</TabsPanel>
      </Tabs>
    </div>
  );
}
