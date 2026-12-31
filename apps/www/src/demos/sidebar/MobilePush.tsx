import { Icon } from "@/components/ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const rows = [
  ["Inbox", "bell"],
  ["Calendar", "calendar"],
  ["Files", "file"],
  ["Search", "search"],
] as const;

export function SidebarMobilePushDemo() {
  return (
    <SidebarProvider>
      <Sidebar mobile="push">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {rows.map(([label, icon], i) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton isActive={i === 0}>
                      <Icon name={icon} />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="gap-2 p-3">
        <div className="flex items-center gap-2">
          <SidebarTrigger />
          <p className="text-sm font-medium">Push</p>
        </div>
        <p className="px-2 text-sm text-muted-foreground">
          Open it. The sidebar pushes this page aside. Press what is left of the
          page to come back.
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
}
