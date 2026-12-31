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
  DrawerOutlet,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function DrawerOutletDemo() {
  return (
    <div className="w-full max-w-sm">
      <Drawer>
        <DrawerOutlet
          keyframes={{ scale: [1, 0.94], borderRadius: ["0px", "16px"] }}
          className="overflow-hidden border bg-background p-4"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium">Drafts</p>
            <DrawerTrigger size="sm">Compose</DrawerTrigger>
          </div>
          <ul className="mt-3 divide-y text-sm text-muted-foreground">
            <li className="py-2">Trip to Pokhara</li>
            <li className="py-2">Notes from the launch</li>
            <li className="py-2">A better cup of tea</li>
          </ul>
        </DrawerOutlet>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerGrip />
          <DrawerHeader>
            <DrawerTitle>New draft</DrawerTitle>
            <DrawerDescription>
              The list steps back as this opens.
            </DrawerDescription>
          </DrawerHeader>
          <Field>
            <FieldLabel>Title</FieldLabel>
            <Input name="drawer-draft" autoComplete="off" />
          </Field>
          <DrawerFooter>
            <DrawerClose variant="default">Create</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
