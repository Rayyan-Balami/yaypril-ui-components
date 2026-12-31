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
} from "@/components/ui/sidebar";

const rows = [
  ["Inbox", "bell"],
  ["Calendar", "calendar"],
  ["Files", "file"],
  ["Search", "search"],
] as const;

export function SidebarFixedDemo() {
  return (
    <SidebarProvider className="h-80 min-h-0 overflow-clip rounded-xl border [--sidebar-width:13rem]">
      <Sidebar collapsible="none">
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
          <p className="text-sm font-medium">Always open</p>
        </div>
        <p className="text-sm text-muted-foreground">
          This one does not close, so it has no trigger.
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
}
