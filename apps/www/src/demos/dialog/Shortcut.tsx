import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function DialogShortcutDemo() {
  return (
    <Dialog>
      <DialogTrigger shortcut="mod+j">
        New contact
        <DialogShortcut />
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle>New contact</DialogTitle>
        <DialogDescription>Add someone to your address book.</DialogDescription>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input name="dialog-contact-name" />
        </Field>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="default">Add</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
