import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function AlertPlainDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert>
        <AlertTitle>Maintenance on Sunday</AlertTitle>
        <AlertDescription>
          The app is read only from 2:00 to 3:00.
        </AlertDescription>
      </Alert>
      <Alert>
        <AlertTitle>Your changes are saved.</AlertTitle>
      </Alert>
    </div>
  );
}
