import {
  createTimelineController,
  TimelineConnector as TimelineConnectorPrimitive,
  TimelineDescription as TimelineDescriptionPrimitive,
  TimelineItem as TimelineItemPrimitive,
  TimelineMarker as TimelineMarkerPrimitive,
  Timeline as TimelinePrimitive,
  TimelineTime as TimelineTimePrimitive,
  TimelineTitle as TimelineTitlePrimitive,
} from "@ui-sdk/react/timeline";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/ui/utils";
import {
  timelineClass,
  timelineConnectorClass,
  timelineDescriptionClass,
  timelineDotClass,
  timelineItemClass,
  timelineMarkerClass,
  timelineTimeClass,
  timelineTitleClass,
} from "./variants";

/** Events in order, down or across. With `feed` it is a list that grows. */
function Timeline({
  className,
  ...props
}: ComponentProps<typeof TimelinePrimitive> & { className?: string }) {
  return (
    <TimelinePrimitive {...props} className={cn(timelineClass, className)} />
  );
}

/** A dot, or the number, letter, icon or avatar you put in it. */
function TimelineMarker({
  className,
  children,
  ...props
}: ComponentProps<typeof TimelineMarkerPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <TimelineMarkerPrimitive
      {...props}
      className={cn(timelineMarkerClass, className)}
    >
      {children ?? <span className={timelineDotClass} />}
    </TimelineMarkerPrimitive>
  );
}

/** One event. `status` says where it stands in a process. */
function TimelineItem({
  className,
  ...props
}: ComponentProps<typeof TimelineItemPrimitive> & { className?: string }) {
  return (
    <TimelineItemPrimitive
      {...props}
      className={cn(timelineItemClass, className)}
    />
  );
}

/** The line to the next event. */
function TimelineConnector({
  className,
  ...props
}: ComponentProps<typeof TimelineConnectorPrimitive> & { className?: string }) {
  return (
    <TimelineConnectorPrimitive
      {...props}
      className={cn(timelineConnectorClass, className)}
    />
  );
}

/** What happened. It names the event. */
function TimelineTitle({
  className,
  ...props
}: ComponentProps<typeof TimelineTitlePrimitive> & { className?: string }) {
  return (
    <TimelineTitlePrimitive
      {...props}
      className={cn(timelineTitleClass, className)}
    />
  );
}

/** When it happened. It is a `time` element, so give it a `dateTime`. */
function TimelineTime({
  className,
  ...props
}: ComponentProps<typeof TimelineTimePrimitive> & { className?: string }) {
  return (
    <TimelineTimePrimitive
      {...props}
      className={cn(timelineTimeClass, className)}
    />
  );
}

/** More about it. */
function TimelineDescription({
  className,
  ...props
}: ComponentProps<typeof TimelineDescriptionPrimitive> & {
  className?: string;
}) {
  return (
    <TimelineDescriptionPrimitive
      {...props}
      className={cn(timelineDescriptionClass, className)}
    />
  );
}

export {
  createTimelineController,
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
};
