"use client";

import { Button } from "@/components/ui/button";

export function ButtonPendingDemo() {
  // The button stays pending until the promise settles.
  const save = () => new Promise((resolve) => setTimeout(resolve, 1500));

  return (
    <Button onClick={save} pendingAnnouncement="Saving">
      Save changes
    </Button>
  );
}
