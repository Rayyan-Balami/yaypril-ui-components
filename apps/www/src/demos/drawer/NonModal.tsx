"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function DrawerNonModalDemo() {
  // The button behind the drawer still works while the drawer is low.
  const [cups, setCups] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <Drawer snapPoints={["11rem", 0.6]} modalAbove="11rem">
        <DrawerTrigger>Start timer</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent className="h-[60dvh]">
          <DrawerHandle />
          <div className="flex items-start justify-between gap-4">
            <DrawerHeader>
              <DrawerTitle>Tea timer</DrawerTitle>
              <DrawerDescription>
                Three minutes for green tea.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerClose variant="secondary" size="sm">
              Stop
            </DrawerClose>
          </div>
          <p className="text-sm text-muted-foreground">
            Drag it up and it takes over the page. Bring it back down to carry
            on.
          </p>
        </DrawerContent>
      </Drawer>
      <Button variant="outline" onClick={() => setCups(cups + 1)}>
        Cups poured: {cups}
      </Button>
    </div>
  );
}
