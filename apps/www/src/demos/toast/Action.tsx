"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function ToastActionDemo() {
  return (
    <Button
      variant="secondary"
      onClick={() => {
        const id = toast({
          title: "Message archived",
          action: {
            label: "Undo",
            onAction() {
              toast.dismiss(id);
              toast({ title: "Message restored" });
            },
          },
        });
      }}
    >
      Archive message
    </Button>
  );
}
