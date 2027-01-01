import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function EmptyAvatarDemo() {
  return (
    <Empty className="max-w-md">
      <EmptyHeader>
        <EmptyMedia>
          <Avatar>
            <AvatarImage src="/avatar/four.png" alt="" />
            <AvatarFallback aria-hidden="true">AL</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>Ada is offline</EmptyTitle>
        <EmptyDescription>
          Leave a message and she will see it later.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Send message</Button>
      </EmptyContent>
    </Empty>
  );
}
