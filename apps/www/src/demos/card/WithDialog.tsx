import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

export function CardWithDialogDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h3>Subscription</h3>
        </CardTitle>
        <CardDescription>Your plan renews every month.</CardDescription>
      </CardHeader>
      <CardFooter>
        <Dialog>
          <DialogTrigger size="sm">Cancel plan</DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cancel your plan?</DialogTitle>
              <DialogDescription>
                You keep access until the month ends.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose>Keep plan</DialogClose>
              <DialogClose variant="destructive">Cancel plan</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
