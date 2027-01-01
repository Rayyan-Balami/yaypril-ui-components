import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export function EmptyBorderlessDemo() {
  return (
    <Empty className="max-w-md border-0">
      <EmptyHeader>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try a shorter search.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
