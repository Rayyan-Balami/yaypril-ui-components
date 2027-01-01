import {
  Message,
  MessageActions,
  MessageBubble,
  MessageGroup,
  MessageReactionPicker,
  MessageReactions,
} from "@/components/ui/message";

export function MessageReactionsDemo() {
  return (
    <MessageGroup className="max-w-sm gap-6">
      <Message>
        <MessageBubble>
          Lunch is on me today.
          <MessageReactions
            defaultValue={[
              { emoji: "❤️", count: 3, pressed: true },
              { emoji: "😂", count: 1 },
            ]}
          />
          <MessageActions>
            <MessageReactionPicker />
          </MessageActions>
        </MessageBubble>
      </Message>
      <Message>
        <MessageBubble>
          I may have booked the wrong week.
          <MessageReactions />
          <MessageActions>
            <MessageReactionPicker />
          </MessageActions>
        </MessageBubble>
      </Message>
      <Message align="end">
        <MessageBubble>
          Shall we walk there?
          <MessageReactions align="start" />
          <MessageActions>
            <MessageReactionPicker emojis={["👍", "👎", "🥾", "🚕"]} />
          </MessageActions>
        </MessageBubble>
      </Message>
    </MessageGroup>
  );
}
