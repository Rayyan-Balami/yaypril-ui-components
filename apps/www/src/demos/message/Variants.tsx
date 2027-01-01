import { Message, MessageContent, MessageGroup } from "@/components/ui/message";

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
        <MessageContent>Default, for other people</MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>Default, for the reader</MessageContent>
      </Message>
      {variants.map(([variant, text]) => (
        <Message key={variant}>
          <MessageContent variant={variant}>{text}</MessageContent>
        </Message>
      ))}
    </MessageGroup>
  );
}
