import { Message, MessageBubble, MessageGroup } from "@/components/ui/message";

const variants = [
  ["brand", "Brand"],
  ["secondary", "Secondary"],
  ["muted", "Muted"],
  ["tinted", "Tinted"],
  ["outline", "Outline"],
  ["ghost", "Ghost has no box, for long text such as an assistant's answer."],
  ["destructive", "Destructive: this was not sent"],
] as const;

export function MessageVariantsDemo() {
  return (
    <MessageGroup className="max-w-sm gap-3">
      <Message>
        <MessageBubble>Default, for other people</MessageBubble>
      </Message>
      <Message align="end">
        <MessageBubble>Default, for the reader</MessageBubble>
      </Message>
      {variants.map(([variant, text]) => (
        <Message key={variant}>
          <MessageBubble variant={variant}>{text}</MessageBubble>
        </Message>
      ))}
    </MessageGroup>
  );
}
