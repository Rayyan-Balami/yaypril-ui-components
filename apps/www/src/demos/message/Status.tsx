import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Message,
  MessageAvatar,
  MessageBubble,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";
import { Spinner } from "@/components/ui/spinner";

export function MessageStatusDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Message align="end">
        <MessageContent>
          <MessageBubble variant="destructive">
            Are you coming down?
          </MessageBubble>
          <MessageFooter>
            Not sent
            <Button variant="link" size="xs" className="h-auto px-0">
              Try again
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar aria-hidden="true">
          <Avatar>
            <AvatarImage src="/avatar/four.png" alt="" />
            <AvatarFallback>M</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageBubble className="flex min-h-9 items-center">
            <Spinner aria-label="Maya is typing" />
          </MessageBubble>
        </MessageContent>
      </Message>
    </div>
  );
}
