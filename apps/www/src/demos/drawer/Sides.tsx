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

const sides = [
  ["top", "Top", "Notifications", "Nothing new since this morning."],
  ["right", "Right", "Bag", "Your bag is empty."],
  ["bottom", "Bottom", "Share", "Anyone with the link can view."],
  ["left", "Left", "Menu", "Pick where to go next."],
] as const;

export function DrawerSidesDemo() {
  return (
    <>
      {sides.map(([side, label, title, text]) => (
        <Drawer key={side} side={side}>
          <DrawerTrigger>{label}</DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{title}</DrawerTitle>
              <DrawerDescription>{text}</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose variant="secondary">Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </>
  );
}
