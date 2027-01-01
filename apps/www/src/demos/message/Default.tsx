import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";

export function MessageDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Message>
        <MessageAvatar aria-hidden="true">
          <Avatar>
            <AvatarImage src="/avatar/four.png" alt="" />
            <AvatarFallback>M</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageHeader>Maya</MessageHeader>
        <MessageContent>
          The hut has two beds left. Shall I take them?
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>Yes, both!</MessageContent>
        <MessageFooter>Read 09:41</MessageFooter>
      </Message>
    </div>
  );
}
