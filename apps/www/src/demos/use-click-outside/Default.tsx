"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useClickOutside } from "@/hooks/use-click-outside";

export function UseClickOutsideDemo() {
  const [title, setTitle] = useState("Trip to Namche");
  const [isEditing, setIsEditing] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useClickOutside(box, () => setIsEditing(false));

  return (
    <div ref={box} className="w-full max-w-xs">
      {isEditing ? (
        <Input
          autoFocus
          aria-label="Title"
          value={title}
          onChange={(event) => setTitle(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") setIsEditing(false);
          }}
        />
      ) : (
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={() => setIsEditing(true)}
        >
          {title || "No title"}
        </Button>
      )}
    </div>
  );
}
