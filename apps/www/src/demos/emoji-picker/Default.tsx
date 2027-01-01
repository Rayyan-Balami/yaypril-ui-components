"use client";

import { useState } from "react";
import { EmojiPicker } from "@/components/ui/emoji-picker";

export function EmojiPickerDemo() {
  const [picked, setPicked] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      <EmojiPicker
        onEmojiClick={({ unicode }) => setPicked(unicode ?? "")}
        className="rounded-md border"
      />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {picked ? `You picked ${picked}` : "Pick one."}
      </p>
    </div>
  );
}
