import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";
import {
  Message,
  MessageActions,
  MessageAvatar,
  MessageBubble,
  MessageContent,
  MessageGroup,
  MessageHeader,
  MessageReactionPicker,
  MessageReactions,
} from "@/components/ui/message";

export function MessageAttachmentDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Message>
        <MessageAvatar aria-hidden="true">
          <Avatar>
            <AvatarImage src="/avatar/four.png" alt="" />
            <AvatarFallback>M</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Maya</MessageHeader>
          <MessageBubble variant="ghost">
            <Image
              src="/lightbox/five.avif"
              alt="Village street lined with flowering vines"
              className="aspect-video w-56 rounded-lg object-cover"
            />
            <MessageReactions defaultValue={[{ emoji: "❤️", count: 2 }]} />
            <MessageActions>
              <MessageReactionPicker />
            </MessageActions>
          </MessageBubble>
        </MessageContent>
      </Message>
      <MessageGroup>
        <Message align="end">
          <MessageBubble variant="outline">
            <a
              href="/dots.svg"
              download="map.svg"
              className="flex items-center gap-2 no-underline after:absolute after:inset-0"
            >
              <Icon name="file" /> map.svg
            </a>
            <MessageReactions />
            <MessageActions>
              <MessageReactionPicker />
            </MessageActions>
          </MessageBubble>
        </Message>
        <Message align="end">
          <MessageBubble>Here is the way back.</MessageBubble>
        </Message>
      </MessageGroup>
    </div>
  );
}
