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
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";

export function DrawerNestedDemo() {
  return (
    <Drawer>
      <DrawerTrigger>Settings</DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerGrip />
        <DrawerHeader>
          <DrawerTitle>Settings</DrawerTitle>
          <DrawerDescription>
            What you hear from us, and when.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Drawer>
            <DrawerTrigger>
              Quiet hours
              <Icon name="chevron-right" data-icon="inline-end" />
            </DrawerTrigger>
            <DrawerBackdrop />
            <DrawerContent>
              <DrawerGrip />
              <DrawerHeader>
                <DrawerTitle>Quiet hours</DrawerTitle>
                <DrawerDescription>
                  Nothing rings between these times.
                </DrawerDescription>
              </DrawerHeader>
              <div className="grid grid-cols-2 gap-3">
                <Field>
                  <FieldLabel>From</FieldLabel>
                  <Input type="time" name="quiet-from" defaultValue="22:00" />
                </Field>
                <Field>
                  <FieldLabel>Until</FieldLabel>
                  <Input type="time" name="quiet-until" defaultValue="07:00" />
                </Field>
              </div>
              <DrawerFooter>
                <DrawerClose variant="default">Save</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <DrawerClose variant="default">Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
