import { Message, MessageContent, MessageGroup } from "@/components/ui/message";

export function MessagePressableDemo() {
  return (
    <MessageGroup className="max-w-sm">
      <Message>
        <MessageContent>What would you like to know?</MessageContent>
      </Message>
      <Message align="end">
        <MessageContent variant="outline" render={<button type="button" />}>
          How do I install it?
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent
          variant="outline"
          render={<a href="/docs/components/" />}
        >
          Show me every component
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
