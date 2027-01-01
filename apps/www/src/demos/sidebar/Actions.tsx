import { Icon } from "@/components/ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

export function SidebarActionsDemo() {
  return (
    <SidebarProvider className="h-72 min-h-0 overflow-clip rounded-xl border [--sidebar-width:14rem]">
      <Sidebar collapsible="none">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add a project">
              <Icon name="plus" />
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                {["Tea house", "Base camp"].map((project) => (
                  <SidebarMenuItem key={project}>
                    <SidebarMenuButton>
                      <Icon name="box" />
                      <span>{project}</span>
                    </SidebarMenuButton>
                    <Menu>
                      <MenuTrigger
                        render={
                          <SidebarMenuAction
                            showOnHover
                            aria-label={`More about ${project}`}
                          />
                        }
                      >
                        <Icon name="dots-three" />
                      </MenuTrigger>
                      <MenuContent>
                        <MenuItem value="rename">Rename</MenuItem>
                        <MenuItem value="delete" variant="destructive">
                          Delete
                        </MenuItem>
                      </MenuContent>
                    </Menu>
                  </SidebarMenuItem>
                ))}
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Icon name="bell" />
                    <span>Inbox</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>24</SidebarMenuBadge>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset />
    </SidebarProvider>
  );
}
