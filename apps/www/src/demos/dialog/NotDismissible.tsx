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

export function DialogNotDismissibleDemo() {
  return (
    <Dialog dismissible={false}>
      <DialogTrigger>Accept the update</DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle>Update required</DialogTitle>
        <DialogDescription>
          Escape and outside presses do nothing here. Use a button.
        </DialogDescription>
        <DialogFooter>
          <DialogClose>Later</DialogClose>
          <DialogClose variant="default">Update</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
