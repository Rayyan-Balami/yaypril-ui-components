import { Progress, ProgressLabel } from "@/components/ui/progress";

export function ProgressIndeterminateDemo() {
  return (
    <Progress className="max-w-sm">
      <ProgressLabel>Connecting to the server</ProgressLabel>
    </Progress>
  );
}
