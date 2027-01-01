import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function DialogCloseButtonDemo() {
  return (
    <Dialog>
      <DialogTrigger>What is new</DialogTrigger>
      <DialogBackdrop />
      <DialogContent showCloseButton>
        <DialogHeader>
          <DialogTitle>What is new</DialogTitle>
          <DialogDescription>
            Search is faster, and drafts save as you type.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
