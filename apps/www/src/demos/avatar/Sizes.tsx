import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";

export function AvatarSizesDemo() {
  return (
    <>
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Avatar size={size}>
            <AvatarImage src="/avatar/one.png" alt="Avery Lane" />
            <AvatarFallback>
              <span aria-hidden="true">AL</span>
              <span className="sr-only">Avery Lane</span>
            </AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>
              <span aria-hidden="true">AL</span>
              <span className="sr-only">Avery Lane</span>
            </AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>
              <Icon name="user" aria-label="Guest" />
            </AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </>
  );
}
