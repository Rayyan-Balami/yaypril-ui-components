"use client";

import { useState } from "react";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function DrawerNotDismissibleDemo() {
  const [refused, setRefused] = useState(false);

  return (
    <div className="contents">
      <Drawer dismissible={false} onDismissAttempt={() => setRefused(true)}>
        <DrawerTrigger>Write a post</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerGrip />
          <DrawerHeader>
            <DrawerTitle>New post</DrawerTitle>
            <DrawerDescription aria-live="polite">
              {refused
                ? "Publish it or discard it first."
                : "Try to swipe it away."}
            </DrawerDescription>
          </DrawerHeader>
          <Field>
            <FieldLabel>Post</FieldLabel>
            <Input name="drawer-post" />
          </Field>
          <DrawerFooter>
            <DrawerClose variant="default">Publish</DrawerClose>
            <DrawerClose variant="destructive">Discard</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
