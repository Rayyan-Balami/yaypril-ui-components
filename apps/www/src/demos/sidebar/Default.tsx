import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export function SidebarDemo() {
  return (
    <SidebarProvider className="h-112 min-h-0 overflow-clip rounded-xl border [--sidebar-width:14rem]">
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <Menu>
                <MenuTrigger
                  render={
                    <SidebarMenuButton
                      size="lg"
                      className="data-open:bg-sidebar-accent"
                    />
                  }
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                    <Icon name="box" />
                  </span>
                  <span className="grid flex-1 text-start leading-tight">
                    <span className="truncate font-medium">Yak &amp; Co</span>
                    <span className="truncate text-xs text-muted-foreground">
                      Expeditions
                    </span>
                  </span>
                  <Icon name="chevrons-up-down" className="ms-auto" />
                </MenuTrigger>
                <MenuContent className="min-w-48">
                  <MenuItem value="yak">Yak &amp; Co</MenuItem>
                  <MenuItem value="tea">Tea House</MenuItem>
                </MenuContent>
              </Menu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Trips</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <Collapsible defaultOpen className="group/collapsible">
                  <CollapsibleTrigger
                    render={<SidebarMenuButton tooltip="Routes" />}
                  >
                    <Icon name="terminal" />
                    <span>Routes</span>
                    <Icon
                      name="chevron-right"
                      className="ms-auto transition-transform group-data-open/collapsible:rotate-90 motion-reduce:transition-none"
                    />
                  </CollapsibleTrigger>
                  <CollapsiblePanel>
                    <SidebarMenuSub>
                      {["Mustang", "Annapurna", "Langtang"].map((route, i) => (
                        <SidebarMenuSubItem key={route}>
                          <SidebarMenuSubButton isActive={i === 0}>
                            <span>{route}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsiblePanel>
                </Collapsible>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inbox">
                  <Icon name="bell" />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>12</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Calendar">
                  <Icon name="calendar" />
                  <span>Calendar</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <Menu>
                <MenuTrigger
                  render={
                    <SidebarMenuButton
                      size="lg"
                      className="data-open:bg-sidebar-accent"
                    />
                  }
                >
                  <Avatar>
                    <AvatarImage src="/avatar/four.png" alt="" />
                    <AvatarFallback>M</AvatarFallback>
                  </Avatar>
                  <span className="grid flex-1 text-start leading-tight">
                    <span className="truncate text-sm font-medium">
                      Maya Gurung
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      maya@example.com
                    </span>
                  </span>
                  <Icon name="chevrons-up-down" className="ms-auto" />
                </MenuTrigger>
                <MenuContent side="top" className="min-w-56">
                  <MenuGroup>
                    <MenuGroupLabel className="flex items-center gap-2 text-foreground">
                      <Avatar>
                        <AvatarImage src="/avatar/four.png" alt="" />
                        <AvatarFallback>M</AvatarFallback>
                      </Avatar>
                      <span className="grid flex-1 text-start leading-tight">
                        <span className="truncate text-sm font-medium">
                          Maya Gurung
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          maya@example.com
                        </span>
                      </span>
                    </MenuGroupLabel>
                  </MenuGroup>
                  <MenuSeparator />
                  <MenuItem value="account">
                    <Icon name="user" />
                    Account
                  </MenuItem>
                  <MenuItem value="notifications">
                    <Icon name="bell" />
                    Notifications
                  </MenuItem>
                  <MenuItem value="security">
                    <Icon name="shield" />
                    Security
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem value="log-out">
                    <Icon name="arrow-right" />
                    Log out
                  </MenuItem>
                </MenuContent>
              </Menu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="gap-2 p-3">
        <div className="flex items-center gap-2">
          <SidebarTrigger />
          <p className="text-sm font-medium">Mustang</p>
        </div>
        <p className="px-2 text-sm text-muted-foreground">
          Press the button, the edge of the sidebar, or Command B.
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
}
