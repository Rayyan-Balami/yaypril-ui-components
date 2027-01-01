"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function DialogFormDemo() {
  const form = useRef<HTMLFormElement>(null);
  const [created, setCreated] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      <Dialog
        onOpenChange={(_open, { returnValue }) => {
          if (!form.current || returnValue !== "create") return;
          setCreated(`Created ${new FormData(form.current).get("project")}.`);
        }}
      >
        <DialogTrigger>New project</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <form ref={form} method="dialog" className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>New project</DialogTitle>
              <DialogDescription>You can rename it later.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input name="project" required autoComplete="off" />
              <FieldError match="valueMissing">
                Give the project a name.
              </FieldError>
            </Field>
            <DialogFooter>
              <DialogClose>Cancel</DialogClose>
              <Button type="submit" value="create">
                Create
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <output className="text-sm text-muted-foreground">
        {created || "No project yet."}
      </output>
    </div>
  );
}
