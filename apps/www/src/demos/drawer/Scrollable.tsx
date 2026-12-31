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

// A scrolling area takes a tab stop, so the keyboard can scroll it.
const steps = Array.from({ length: 24 }, (_, i) => i + 1);

export function DrawerScrollableDemo() {
  return (
    <Drawer>
      <DrawerTrigger>Read the recipe</DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent initialFocus="content">
        <DrawerGrip />
        <DrawerHeader>
          <DrawerTitle>Dal bhat</DrawerTitle>
          <DrawerDescription>Serves four, in about an hour.</DrawerDescription>
        </DrawerHeader>
        <section
          className="min-h-0 flex-1 overflow-y-auto scroll-fade-y text-sm text-muted-foreground"
          tabIndex={0}
          aria-label="Steps"
        >
          {steps.map((n) => (
            <p key={n} className="mb-3">
              Step {n}. Stir, taste, and wait a little longer than you want to.
            </p>
          ))}
        </section>
        <DrawerFooter>
          <DrawerClose variant="default">Start cooking</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
