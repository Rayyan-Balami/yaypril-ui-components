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

const steps = [
  ["Out for delivery", "Today, 9:12 AM"],
  ["Left the warehouse", "Yesterday, 6:40 PM"],
  ["Order placed", "Monday, 11:05 AM"],
] as const;

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger>Track order</DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerGrip />
        <DrawerHeader>
          <DrawerTitle>Arriving today</DrawerTitle>
          <DrawerDescription>
            Between 2 and 4 PM, at your door.
          </DrawerDescription>
        </DrawerHeader>
        <ul className="divide-y text-sm">
          {steps.map(([title, time]) => (
            <li key={title} className="flex justify-between gap-4 py-3">
              {title}
              <span className="text-muted-foreground">{time}</span>
            </li>
          ))}
        </ul>
        <DrawerFooter>
          <DrawerClose variant="default">Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
