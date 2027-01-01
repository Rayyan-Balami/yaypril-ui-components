import { Badge } from "@/components/ui/badge";

export function BadgeLinkDemo() {
  return (
    <>
      <Badge render={<a href="/docs/components/badge" />}>Default link</Badge>
      <Badge variant="link" render={<a href="/docs/components/badge" />}>
        Text link
      </Badge>
      <Badge variant="outline" render={<a href="/docs/components/badge" />}>
        Outline link
      </Badge>
    </>
  );
}
