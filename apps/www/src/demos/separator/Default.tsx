import { Separator } from "@/components/ui/separator";

export function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-sm">
      <p className="font-medium">Account</p>
      <Separator />
      <div className="flex h-5 items-center gap-3 text-muted-foreground">
        <span>Profile</span>
        <Separator orientation="vertical" />
        <span>Billing</span>
        <Separator orientation="vertical" />
        <span>Team</span>
      </div>
    </div>
  );
}
