"use client";

import { useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";

export function DialogFromMenuDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Menu onAction={() => setOpen(true)}>
        <MenuTrigger>File actions</MenuTrigger>
        <MenuContent>
          <MenuItem value="rename">Rename</MenuItem>
        </MenuContent>
      </Menu>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>Rename file</DialogTitle>
          <Field>
            <FieldLabel>File name</FieldLabel>
            <Input name="dialog-file-name" defaultValue="notes.md" />
          </Field>
          <DialogFooter>
            <DialogClose>Cancel</DialogClose>
            <DialogClose variant="default">Rename</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
