import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from "@/components/ui/dialog";

const notes = Array.from({ length: 24 }, (_, i) => i + 1);

export function DialogViewportDemo() {
  return (
    <Dialog>
      <DialogTrigger>Read release notes</DialogTrigger>
      <DialogBackdrop />
      <DialogViewport>
        <DialogContent className="m-auto" initialFocus="content">
          <DialogTitle>Release notes</DialogTitle>
          <DialogDescription>
            The whole dialog scrolls over the page.
          </DialogDescription>
          {notes.map((n) => (
            <p key={n} className="text-sm text-muted-foreground">
              Change {n}. Small fixes to spacing, focus rings and keyboard
              support.
            </p>
          ))}
          <DialogFooter>
            <DialogClose variant="default">Done</DialogClose>
          </DialogFooter>
        </DialogContent>
      </DialogViewport>
    </Dialog>
  );
}
