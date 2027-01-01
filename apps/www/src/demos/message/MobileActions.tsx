import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Icon } from "@/components/ui/icon";
import {
  Message,
  MessageActions,
  MessageBubble,
  MessageGroup,
  MessageReactionPicker,
  MessageReactions,
} from "@/components/ui/message";

export function MessageMobileActionsDemo() {
  return (
    <MessageGroup className="min-h-svh justify-center gap-6 p-4">
      <Message>
        <MessageBubble>
          Hold me for a menu.
          <MessageReactions />
          <MessageActions>
            <MessageReactionPicker />
            <Button variant="ghost" size="icon" aria-label="Reply">
              <Icon name="arrow-left" />
            </Button>
            <CopyButton size="icon" value="Hold me for a menu." />
          </MessageActions>
        </MessageBubble>
      </Message>
      <Message align="end">
        <MessageBubble>
          Hold me for just the emoji.
          <MessageReactions />
          <MessageActions>
            <MessageReactionPicker />
          </MessageActions>
        </MessageBubble>
      </Message>
    </MessageGroup>
  );
}
