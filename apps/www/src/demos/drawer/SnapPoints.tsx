import {
  Drawer,
  DrawerBackdrop,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const trails = [
  ["Shivapuri Peak", "11 km"],
  ["Champadevi Ridge", "9 km"],
  ["Nagarjun Forest", "8 km"],
  ["Phulchowki", "14 km"],
  ["Chisapani", "18 km"],
  ["Namobuddha", "10 km"],
  ["Sundarijal Falls", "5 km"],
  ["Kakani", "12 km"],
  ["Lakuri Bhanjyang", "13 km"],
  ["Ranikot", "7 km"],
  ["Nagarkot Loop", "16 km"],
  ["Hattiban", "6 km"],
] as const;

export function DrawerSnapPointsDemo() {
  return (
    <Drawer snapPoints={[0.3, 0.6, 1]} defaultSnapPoint={0.6}>
      <DrawerTrigger>Browse trails</DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent className="h-[calc(100dvh-3rem)] max-h-none">
        <DrawerHandle />
        <DrawerHeader>
          <DrawerTitle>Trails nearby</DrawerTitle>
          <DrawerDescription>
            Drag, or press the bar, to see more.
          </DrawerDescription>
        </DrawerHeader>
        <ul className="min-h-0 flex-1 divide-y overflow-y-auto scroll-fade-y text-sm">
          {trails.map(([name, length]) => (
            <li key={name} className="flex justify-between gap-4 py-3">
              {name}
              <span className="text-muted-foreground">{length}</span>
            </li>
          ))}
        </ul>
      </DrawerContent>
    </Drawer>
  );
}
