import {
  Message,
  MessageContent,
  MessageGroup,
  MessageReactions,
} from "@/components/ui/message";

export function MessageStaticReactionsDemo() {
  return (
    <MessageGroup className="max-w-sm gap-6">
      <Message>
        <MessageContent>
          The bus leaves at seven.
          <MessageReactions
            side="top"
            disabled
            defaultValue={[{ emoji: "😮", count: 1 }]}
          />
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          In the morning?
          <MessageReactions
            disabled
            defaultValue={[
              { emoji: "❤️", count: 3 },
              { emoji: "😂", count: 1 },
            ]}
          />
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
