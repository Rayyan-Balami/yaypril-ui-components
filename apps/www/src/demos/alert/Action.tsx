import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function AlertActionDemo() {
  return (
    <Alert className="max-w-md">
      <Icon name="refresh" />
      <AlertTitle>Update ready</AlertTitle>
      <AlertDescription>Reload to get the new version.</AlertDescription>
      <AlertAction>
        <Button size="sm" variant="secondary">
          Reload
        </Button>
        <Button size="sm" variant="ghost">
          Later
        </Button>
      </AlertAction>
    </Alert>
  );
}
