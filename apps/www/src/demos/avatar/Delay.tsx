import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AvatarDelayDemo() {
  return (
    <Avatar>
      <AvatarImage src="/avatar/one.png" alt="Avery Lane" />
      <AvatarFallback delay={600}>
        <span aria-hidden="true">AL</span>
        <span className="sr-only">Avery Lane</span>
      </AvatarFallback>
    </Avatar>
  );
}
