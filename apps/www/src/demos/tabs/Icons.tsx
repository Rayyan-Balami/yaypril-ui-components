import { Icon } from "@/components/ui/icon";
import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabIcon,
} from "@/components/ui/tabs";

export function TabsIconsDemo() {
  return (
    <Tabs defaultValue="profile" className="w-fit">
      <TabsList aria-label="Account">
        <TabsTab value="profile">
          <TabsTabIcon>
            <Icon name="user" />
          </TabsTabIcon>
          Profile
        </TabsTab>
        <TabsTab value="alerts">
          <TabsTabIcon>
            <Icon name="bell" />
          </TabsTabIcon>
          Alerts
        </TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="profile">Your public details.</TabsPanel>
      <TabsPanel value="alerts">How we reach you.</TabsPanel>
    </Tabs>
  );
}
