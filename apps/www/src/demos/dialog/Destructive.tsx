import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function DialogDestructiveDemo() {
  return (
    <Dialog>
      <DialogTrigger variant="destructive">Delete project</DialogTrigger>
      <DialogBackdrop />
      <DialogContent initialFocus="content">
        <DialogHeader>
          <DialogTitle>Delete project?</DialogTitle>
          <DialogDescription>
            This removes the project and its data for good.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="destructive">Delete</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
