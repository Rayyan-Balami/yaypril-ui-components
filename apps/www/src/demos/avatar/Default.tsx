import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";

export function AvatarDemo() {
  return (
    <>
      <Avatar>
        <AvatarImage src="/avatar/one.png" alt="Avery Lane" />
        <AvatarFallback>
          <span aria-hidden="true">AL</span>
          <span className="sr-only">Avery Lane</span>
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/missing-avatar.png" alt="Jordan Kim" />
        <AvatarFallback>
          <span aria-hidden="true">JK</span>
          <span className="sr-only">Jordan Kim</span>
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>
          <Icon name="user" aria-label="Guest" />
        </AvatarFallback>
      </Avatar>
    </>
  );
}
