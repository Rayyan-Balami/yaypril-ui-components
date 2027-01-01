import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Icon } from "@/components/ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import {
  Message,
  MessageActions,
  MessageBubble,
  MessageGroup,
  MessageReactionPicker,
  MessageReactions,
} from "@/components/ui/message";

export function MessageActionsDemo() {
  return (
    <MessageGroup className="max-w-sm gap-6">
      <Message>
        <MessageBubble>
          The yak ate the map.
          <MessageReactions />
          <MessageActions>
            <MessageReactionPicker />
            <Button variant="ghost" size="icon" aria-label="Reply">
              <Icon name="arrow-left" />
            </Button>
            <CopyButton size="icon" value="The yak ate the map." />
          </MessageActions>
        </MessageBubble>
      </Message>
      <Message align="end">
        <MessageBubble>
          Then we follow the yak.
          <MessageActions>
            <Menu>
              <MenuTrigger
                variant="ghost"
                size="icon"
                aria-label="More actions"
              >
                <Icon name="dots-three" />
              </MenuTrigger>
              <MenuContent>
                <MenuItem value="edit">Edit</MenuItem>
                <MenuItem value="delete" variant="destructive">
                  Delete
                </MenuItem>
              </MenuContent>
            </Menu>
          </MessageActions>
        </MessageBubble>
      </Message>
    </MessageGroup>
  );
}
