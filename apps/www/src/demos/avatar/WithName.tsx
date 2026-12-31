import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AvatarWithNameDemo() {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Avatar>
        <AvatarImage src="/avatar/one.png" alt="" />
        <AvatarFallback aria-hidden="true">AL</AvatarFallback>
      </Avatar>
      <span className="font-medium">Avery Lane</span>
    </div>
  );
}
