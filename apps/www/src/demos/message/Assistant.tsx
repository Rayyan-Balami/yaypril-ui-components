import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Icon } from "@/components/ui/icon";
import {
  Message,
  MessageBubble,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";

export function MessageAssistantDemo() {
  return (
    <Message className="max-w-md">
      <MessageContent>
        <MessageBubble variant="ghost">
          Pack in layers: something warm, something dry over it, and a hat.
          Mornings start below zero, and by noon you will carry most of it.
        </MessageBubble>
        <MessageFooter className="px-0">
          <CopyButton
            size="icon"
            value="Pack in layers: something warm, something dry over it, and a hat."
          />
          <Button variant="ghost" size="icon" aria-label="Answer again">
            <Icon name="refresh" />
          </Button>
        </MessageFooter>
      </MessageContent>
    </Message>
  );
}
