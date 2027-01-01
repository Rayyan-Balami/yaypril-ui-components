import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Icon } from "@/components/ui/icon";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageGroup,
  MessageReactionPicker,
  MessageReactions,
} from "@/components/ui/message";

export function MessageMobileActionsDemo() {
  return (
    <MessageGroup className="min-h-svh justify-center gap-6 p-4">
      <Message>
        <MessageContent>
          Hold me for a menu.
          <MessageReactions />
          <MessageActions>
            <MessageReactionPicker />
            <Button variant="ghost" size="icon" aria-label="Reply">
              <Icon name="arrow-left" />
            </Button>
            <CopyButton size="icon" value="Hold me for a menu." />
          </MessageActions>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          Hold me for just the emoji.
          <MessageReactions />
          <MessageActions>
            <MessageReactionPicker />
          </MessageActions>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
