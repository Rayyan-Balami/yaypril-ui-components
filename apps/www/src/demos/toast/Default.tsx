"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function ToastDemo() {
  return (
    <Button
      variant="secondary"
      onClick={() => {
        toast({
          title: "Event created",
          description: "Sunday, December 3 at 9:00 AM",
        });
      }}
    >
      Show toast
    </Button>
  );
}
