import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Message,
  MessageAvatar,
  MessageBubble,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";

export function MessageGroupDemo() {
  return (
    <MessageGroup className="max-w-sm">
      <Message>
        <MessageAvatar />
        <MessageContent>
          <MessageHeader>Maya</MessageHeader>
          <MessageBubble>I am at the station.</MessageBubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar />
        <MessageContent>
          <MessageBubble>There is a dog here.</MessageBubble>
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
          <MessageBubble>We may be late.</MessageBubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
