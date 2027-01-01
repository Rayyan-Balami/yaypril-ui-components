"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Message,
  MessageBubble,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";

export function MessageSendDemo() {
  const [sent, setSent] = useState<string[]>([]);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    log.current?.scrollTo(0, log.current.scrollHeight);
  }, [sent]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div
        ref={log}
        role="log"
        aria-label="Messages"
        className="flex h-48 flex-col gap-3 overflow-y-auto scroll-fade-y scrollbar-thin"
      >
        <Message>
          <MessageContent>
            <MessageHeader>Maya</MessageHeader>
            <MessageBubble>What shall we cook tonight?</MessageBubble>
          </MessageContent>
        </Message>
        {sent.map((text, i) => (
          <Message key={i} align="end">
            <MessageContent>
              <MessageBubble>{text}</MessageBubble>
            </MessageContent>
          </Message>
        ))}
      </div>
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const text = String(
            new FormData(event.currentTarget).get("message"),
          ).trim();
          if (!text) return;
          setSent([...sent, text]);
          event.currentTarget.reset();
        }}
      >
        <Input
          name="message"
          aria-label="Message"
          placeholder="Write a message"
          autoComplete="off"
        />
        <Button type="submit">Send</Button>
      </form>
    </div>
  );
}
