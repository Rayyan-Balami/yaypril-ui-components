"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

const messages = [
  {
    type: "success",
    title: "Changes saved",
    description: "Your deployment is live.",
  },
  {
    type: "info",
    title: "Update ready",
    description: "Reload when you finish.",
  },
  {
    type: "warning",
    title: "Storage almost full",
    description: "92% is in use.",
  },
  {
    type: "error",
    title: "Could not save",
    description: "Check your connection.",
  },
] as const;

export function ToastTypesDemo() {
  return (
    <>
      {messages.map((message) => (
        <Button
          key={message.type}
          variant="secondary"
          className="capitalize"
          onClick={() => {
            toast(message);
          }}
        >
          {message.type}
        </Button>
      ))}
    </>
  );
}
