import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";

export function BreadcrumbMenuDemo() {
  return (
    <Breadcrumb aria-label="Breadcrumb with a menu">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <Menu>
            <MenuTrigger
              variant="ghost"
              size="icon-xs"
              aria-label="Show more pages"
            >
              <BreadcrumbEllipsis />
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem
                value="button"
                render={<a href="/docs/components/button" />}
              >
                Button
              </MenuItem>
              <MenuItem
                value="select"
                render={<a href="/docs/components/select" />}
              >
                Select
              </MenuItem>
            </MenuContent>
          </Menu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
