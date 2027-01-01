"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function ToastPromiseDemo() {
  return (
    <Button
      variant="secondary"
      onClick={() => {
        toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
          loading: { title: "Creating event" },
          success: () => ({ title: "Event created" }),
          error: { title: "Could not create the event" },
        });
      }}
    >
      Create event
    </Button>
  );
}
