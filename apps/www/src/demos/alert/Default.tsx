import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Icon } from "@/components/ui/icon";

export function AlertDemo() {
  return (
    <Alert className="max-w-md">
      <Icon name="info" />
      <AlertTitle>A new version is out</AlertTitle>
      <AlertDescription>Reload when you finish editing.</AlertDescription>
    </Alert>
  );
}
