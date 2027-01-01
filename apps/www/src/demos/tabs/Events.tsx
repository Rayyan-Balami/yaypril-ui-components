"use client";

import { useState } from "react";
import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/ui/tabs";

export function TabsEventsDemo() {
  const [change, setChange] = useState("No change yet.");

  return (
    <div className="flex w-40 flex-col gap-3">
      <Tabs
        defaultValue="inbox"
        onValueChange={(value, { reason }) => setChange(`${value} (${reason})`)}
      >
        <TabsList aria-label="Mail">
          <TabsTab value="inbox">Inbox</TabsTab>
          <TabsTab value="sent">Sent</TabsTab>
          <TabsIndicator />
        </TabsList>
        <TabsPanel value="inbox">3 unread messages.</TabsPanel>
        <TabsPanel value="sent">12 messages sent.</TabsPanel>
      </Tabs>
      <output className="text-sm text-muted-foreground">{change}</output>
    </div>
  );
}
