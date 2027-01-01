import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function AvatarPendingDemo() {
  const [pending, setPending] = useState(false);

  async function upload() {
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setPending(false);
  }

  return (
    <>
      <Avatar size="lg" pending={pending}>
        <AvatarImage src="/avatar/one.png" alt="Avery Lane" />
        <AvatarFallback>
          <span aria-hidden="true">AL</span>
          <span className="sr-only">Avery Lane</span>
        </AvatarFallback>
      </Avatar>
      <Button
        variant="outline"
        pendingAnnouncement="Uploading"
        onClick={upload}
      >
        Change picture
      </Button>
    </>
  );
}
