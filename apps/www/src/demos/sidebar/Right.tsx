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

export function SidebarRightDemo() {
  return (
    <SidebarProvider className="h-80 min-h-0 overflow-clip rounded-xl border [--sidebar-width:13rem]">
      <SidebarInset className="gap-2 p-3">
        <div className="flex items-center gap-2">
          <SidebarTrigger side="right" className="order-last ms-auto" />
          <p className="text-sm font-medium">On the right</p>
        </div>
        <p className="text-sm text-muted-foreground">Put it after the page.</p>
      </SidebarInset>
      <Sidebar side="right">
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
    </SidebarProvider>
  );
}
