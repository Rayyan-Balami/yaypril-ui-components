"use client";

import { useState } from "react";
import { EmojiPicker } from "@/components/ui/emoji-picker";
import { Icon } from "@/components/ui/icon";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function EmojiPickerInPopoverDemo() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  return (
    <div className="w-full max-w-xs">
      <InputGroup>
        <InputGroupInput
          aria-label="Message"
          placeholder="Say something"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <InputGroupAddon align="inline-end">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              variant="ghost"
              size="icon-xs"
              aria-label="Add an emoji"
            >
              <Icon name="emoji" />
            </PopoverTrigger>
            <PopoverContent
              aria-label="Emoji"
              align="end"
              className="w-auto overflow-hidden rounded-md p-0"
            >
              <EmojiPicker
                onEmojiClick={({ unicode }) => {
                  setText((text) => text + (unicode ?? ""));
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
