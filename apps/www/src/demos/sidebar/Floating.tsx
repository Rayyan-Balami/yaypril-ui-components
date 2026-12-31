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

export function SidebarFloatingDemo() {
  return (
    <SidebarProvider className="h-80 min-h-0 overflow-clip rounded-xl border [--sidebar-width:13rem]">
      <Sidebar variant="floating" collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {rows.map(([label, icon], i) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton isActive={i === 0} tooltip={label}>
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
          <p className="text-sm font-medium">Floating</p>
        </div>
        <p className="px-2 text-sm text-muted-foreground">
          The sidebar is a card with a gap around it.
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
}
