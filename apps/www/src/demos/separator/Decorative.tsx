import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function SeparatorDecorativeDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Button>Sign in with passkey</Button>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Separator decorative className="flex-1" />
        or
        <Separator decorative className="flex-1" />
      </div>
      <Button variant="outline">Email me a link</Button>
    </div>
  );
}
