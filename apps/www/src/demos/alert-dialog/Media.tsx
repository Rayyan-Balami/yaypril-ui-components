import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Icon } from "@/components/ui/icon";

export function AlertDialogMediaDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger>Share location</AlertDialogTrigger>
      <AlertDialogBackdrop />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Icon name="shield" />
          </AlertDialogMedia>
          <AlertDialogTitle>Share your location?</AlertDialogTitle>
          <AlertDialogDescription>
            Your team sees where you are until you turn it off.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose>Not now</AlertDialogClose>
          <AlertDialogClose value="confirm" variant="default">
            Share
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
