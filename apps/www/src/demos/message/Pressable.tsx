import { Message, MessageBubble, MessageGroup } from "@/components/ui/message";

export function MessagePressableDemo() {
  return (
    <MessageGroup className="max-w-sm">
      <Message>
        <MessageBubble>What would you like to know?</MessageBubble>
      </Message>
      <Message align="end">
        <MessageBubble variant="outline" render={<button type="button" />}>
          How do I install it?
        </MessageBubble>
      </Message>
      <Message align="end">
        <MessageBubble
          variant="outline"
          render={<a href="/docs/components/" />}
        >
          Show me every component
        </MessageBubble>
      </Message>
    </MessageGroup>
  );
}
