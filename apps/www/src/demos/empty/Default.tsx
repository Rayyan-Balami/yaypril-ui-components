import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Icon } from "@/components/ui/icon";

export function EmptyDemo() {
  return (
    <Empty className="max-w-md">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon name="search" />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create a project to see it here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">New project</Button>
        <Button size="sm" variant="outline">
          Import
        </Button>
      </EmptyContent>
    </Empty>
  );
}
