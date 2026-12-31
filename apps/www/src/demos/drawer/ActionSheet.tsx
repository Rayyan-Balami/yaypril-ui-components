"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

export function DrawerActionSheetDemo() {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Photo options
      </Button>
      <Drawer
        open={open}
        onOpenChange={(next, { returnValue }) => {
          setOpen(next);
          if (!next) setChosen(returnValue ?? "nothing");
        }}
      >
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Sunrise.jpg</DrawerTitle>
            <DrawerDescription>Taken today at 5:48.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose variant="secondary" value="share">
              Share
            </DrawerClose>
            <DrawerClose variant="secondary" value="duplicate">
              Duplicate
            </DrawerClose>
            <DrawerClose variant="destructive" value="delete">
              Delete
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <output className="text-sm text-muted-foreground">
        {chosen ? `Chose ${chosen}.` : "Nothing chosen."}
      </output>
    </div>
  );
}
