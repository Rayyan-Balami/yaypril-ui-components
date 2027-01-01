import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function DialogSheetDemo() {
  return (
    <Dialog presentation="sheet">
      <DialogTrigger>Open as a sheet</DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle>Add reminder</DialogTitle>
        <DialogDescription>
          Swipe down on a touch screen to close it.
        </DialogDescription>
        <Field>
          <FieldLabel>Reminder</FieldLabel>
          <Input name="dialog-reminder" />
        </Field>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="default">Add</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
