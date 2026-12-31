import { Button } from "@/components/ui/button";

export function ButtonLinkDemo() {
  return (
    <Button render={<a href="/docs/installation" />} variant="outline">
      Read the installation guide
    </Button>
  );
}
