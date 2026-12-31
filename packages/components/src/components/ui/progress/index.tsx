import {
  ProgressIndicator,
  ProgressLabel as ProgressLabelPrimitive,
  Progress as ProgressPrimitive,
  ProgressTrack,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/ui/utils";
import {
  progressClass,
  progressIndicatorClass,
  progressLabelClass,
  progressTrackClass,
  progressValueClass,
} from "./variants";

/** How far a task is. Without a `value` it shows that the task is under way. */
function Progress({
  className,
  children,
  ...props
}: ComponentProps<typeof ProgressPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ProgressPrimitive {...props} className={cn(progressClass, className)}>
      {children}
      <ProgressTrack className={progressTrackClass}>
        <ProgressIndicator className={progressIndicatorClass} />
      </ProgressTrack>
    </ProgressPrimitive>
  );
}

/** The name of the task, above the bar. */
function ProgressLabel({
  className,
  ...props
}: ComponentProps<typeof ProgressLabelPrimitive> & { className?: string }) {
  return (
    <ProgressLabelPrimitive
      {...props}
      className={cn(progressLabelClass, className)}
    />
  );
}

/** The value as text, such as 60%. */
function ProgressValue({
  className,
  ...props
}: ComponentProps<typeof ProgressValuePrimitive> & { className?: string }) {
  return (
    <ProgressValuePrimitive
      {...props}
      className={cn(progressValueClass, className)}
    />
  );
}

export { Progress, ProgressLabel, ProgressValue };
