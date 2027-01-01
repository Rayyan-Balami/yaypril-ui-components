import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";

export function BadgeWithIconDemo() {
  return (
    <>
      <Badge variant="secondary">
        <Icon name="check" />
        Verified
      </Badge>
      <Badge variant="outline">
        <Icon name="lock" />
        Private
      </Badge>
      <Badge variant="destructive">
        <Icon name="warning" />
        Overdue
      </Badge>
    </>
  );
}
