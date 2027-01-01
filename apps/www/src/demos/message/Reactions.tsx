import {
  Message,
  MessageActions,
  MessageContent,
  MessageGroup,
  MessageReactionPicker,
  MessageReactions,
} from "@/components/ui/message";

export function MessageReactionsDemo() {
  return (
    <MessageGroup className="max-w-sm gap-6">
      <Message>
        <MessageContent>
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
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          I may have booked the wrong week.
          <MessageReactions />
          <MessageActions>
            <MessageReactionPicker />
          </MessageActions>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          Shall we walk there?
          <MessageReactions align="start" />
          <MessageActions>
            <MessageReactionPicker emojis={["👍", "👎", "🥾", "🚕"]} />
          </MessageActions>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
