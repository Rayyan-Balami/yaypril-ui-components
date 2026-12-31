import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

export function ProgressDemo() {
  return (
    <Progress value={60} className="max-w-sm">
      <ProgressLabel>Uploading photos</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}
