import {
  Message,
  MessageBubble,
  MessageGroup,
  MessageReactions,
} from "@/components/ui/message";

export function MessageStaticReactionsDemo() {
  return (
    <MessageGroup className="max-w-sm gap-6">
      <Message>
        <MessageBubble>
          The bus leaves at seven.
          <MessageReactions
            side="top"
            disabled
            defaultValue={[{ emoji: "😮", count: 1 }]}
          />
        </MessageBubble>
      </Message>
      <Message align="end">
        <MessageBubble>
          In the morning?
          <MessageReactions
            disabled
            defaultValue={[
              { emoji: "❤️", count: 3 },
              { emoji: "😂", count: 1 },
            ]}
          />
        </MessageBubble>
      </Message>
    </MessageGroup>
  );
}
