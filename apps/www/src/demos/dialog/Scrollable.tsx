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

// A scrolling area takes a tab stop, so the keyboard can scroll it.
const terms = Array.from({ length: 12 }, (_, i) => i + 1);

export function DialogScrollableDemo() {
  return (
    <Dialog>
      <DialogTrigger>Scrolling content</DialogTrigger>
      <DialogBackdrop />
      <DialogContent initialFocus="content">
        <DialogHeader>
          <DialogTitle>Terms of use</DialogTitle>
          <DialogDescription>
            The title and buttons stay in view.
          </DialogDescription>
        </DialogHeader>
        <section
          className="max-h-60 overflow-y-auto scroll-fade-y text-sm text-muted-foreground"
          tabIndex={0}
          aria-label="Terms"
        >
          {terms.map((n) => (
            <p key={n} className="mb-3">
              Section {n}. Keep your account safe and tell us if someone else
              uses it.
            </p>
          ))}
        </section>
        <DialogFooter>
          <DialogClose>Decline</DialogClose>
          <DialogClose variant="default">Accept</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
