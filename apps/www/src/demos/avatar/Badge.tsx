import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";

export function AvatarBadgeDemo() {
  return (
    <>
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarImage src="/avatar/one.png" alt="Avery Lane" />
          <AvatarFallback>
            <span aria-hidden="true">AL</span>
            <span className="sr-only">Avery Lane</span>
          </AvatarFallback>
          <AvatarBadge>
            <span className="sr-only">Online</span>
          </AvatarBadge>
        </Avatar>
      ))}
      <Avatar size="lg">
        <AvatarImage src="/avatar/one.png" alt="Avery Lane" />
        <AvatarFallback>
          <span aria-hidden="true">AL</span>
          <span className="sr-only">Avery Lane</span>
        </AvatarFallback>
        <AvatarBadge>
          <Icon name="check" />
          <span className="sr-only">Verified</span>
        </AvatarBadge>
      </Avatar>
    </>
  );
}
