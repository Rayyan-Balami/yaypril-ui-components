"use client";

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

export function DrawerActionDemo() {
  // Stands in for your own request.
  const save = () => new Promise((resolve) => setTimeout(resolve, 1200));

  return (
    <div className="contents">
      <Drawer>
        <DrawerTrigger>Add a note</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent keepMounted>
          <DrawerGrip />
          <DrawerHeader>
            <DrawerTitle>Add a note</DrawerTitle>
            <DrawerDescription>
              What you type stays if you close it.
            </DrawerDescription>
          </DrawerHeader>
          <Field>
            <FieldLabel>Note</FieldLabel>
            <Input name="drawer-note" />
          </Field>
          <DrawerFooter>
            <DrawerClose variant="default" action={save}>
              Save
            </DrawerClose>
            <DrawerClose>Cancel</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
