import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function DrawerFloatingDemo() {
  return (
    <>
      {(["bottom", "right"] as const).map((side) => (
        <Drawer key={side} side={side}>
          <DrawerTrigger>
            {side === "bottom" ? "Bottom" : "Right"}
          </DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent variant="floating">
            <DrawerHeader>
              <DrawerTitle>Leave without saving?</DrawerTitle>
              <DrawerDescription>
                Your last change is from a minute ago.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose variant="default">Save and leave</DrawerClose>
              <DrawerClose variant="secondary">Keep editing</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </>
  );
}
