import {
  Message,
  MessageActions,
  MessageBubble,
  MessageReactionPicker,
  MessageReactions,
} from "@/components/ui/message";

export function MessageOneReactionDemo() {
  return (
    <Message className="max-w-sm">
      <MessageBubble>
        The release is out. Thank you, everyone!
        <MessageReactions
          multiple={false}
          align="start"
          defaultValue={[
            { emoji: "🎉", count: 6 },
            { emoji: "🙏", count: 2 },
          ]}
        />
        <MessageActions>
          <MessageReactionPicker emojis={["🎉", "🙏", "🚀", "🫖"]} />
        </MessageActions>
      </MessageBubble>
    </Message>
  );
}
