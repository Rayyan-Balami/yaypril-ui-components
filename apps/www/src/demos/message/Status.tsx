import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";
import { Spinner } from "@/components/ui/spinner";

export function MessageStatusDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Message align="end">
        <MessageContent variant="destructive">
          Are you coming down?
        </MessageContent>
        <MessageFooter>
          Not sent
          <Button variant="link" size="xs" className="h-auto px-0">
            Try again
          </Button>
        </MessageFooter>
      </Message>
      <Message>
        <MessageAvatar aria-hidden="true">
          <Avatar>
            <AvatarImage src="/avatar/four.png" alt="" />
            <AvatarFallback>M</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent className="flex min-h-9 items-center">
          <Spinner aria-label="Maya is typing" />
        </MessageContent>
      </Message>
    </div>
  );
}
