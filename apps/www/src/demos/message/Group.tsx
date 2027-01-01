import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";

export function MessageGroupDemo() {
  return (
    <MessageGroup className="max-w-sm">
      <Message>
        <MessageAvatar />
        <MessageHeader>Maya</MessageHeader>
        <MessageContent>I am at the station.</MessageContent>
      </Message>
      <Message>
        <MessageAvatar />
        <MessageContent>There is a dog here.</MessageContent>
      </Message>
      <Message>
        <MessageAvatar aria-hidden="true">
          <Avatar>
            <AvatarImage src="/avatar/four.png" alt="" />
            <AvatarFallback>M</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>We may be late.</MessageContent>
      </Message>
    </MessageGroup>
  );
}
