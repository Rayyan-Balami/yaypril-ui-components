import { Badge } from "@/components/ui/badge";

export function BadgeVariantsDemo() {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="destructive">Failed</Badge>
    </>
  );
}
