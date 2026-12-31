import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Icon } from "@/components/ui/icon";

export function AlertDestructiveDemo() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <Icon name="warning" />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Check your card details and try again.
      </AlertDescription>
    </Alert>
  );
}
