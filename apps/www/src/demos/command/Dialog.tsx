"use client";

import { useState } from "react";
import {
  Command,
  CommandDialogContent,
  CommandEmpty,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogBackdrop, DialogTrigger } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";

export function CommandDialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger shortcut="mod+j">Open commands</DialogTrigger>
      <DialogBackdrop />
      <CommandDialogContent title="Commands">
        <Command onAction={() => setOpen(false)}>
          <CommandInput
            aria-label="Search commands"
            placeholder="Type a command"
          >
            <Kbd size="sm" className="pointer-coarse:hidden">
              Esc
            </Kbd>
          </CommandInput>
          <CommandEmpty />
          <CommandList>
            <CommandItem value="new-file">
              <CommandItemText>New file</CommandItemText>
            </CommandItem>
            <CommandItem value="new-folder">
              <CommandItemText>New folder</CommandItemText>
            </CommandItem>
            <CommandItem value="rename">
              <CommandItemText>Rename</CommandItemText>
            </CommandItem>
          </CommandList>
          <CommandFooter />
        </Command>
      </CommandDialogContent>
    </Dialog>
  );
}
