import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTitle,
} from "@/components/ui/timeline";

export function TimelineMarkersDemo() {
  return (
    <Timeline aria-label="Project history" className="max-w-sm">
      <TimelineItem>
        <TimelineMarker>
          <Avatar>
            <AvatarImage src="/avatar/one.png" alt="" />
            <AvatarFallback aria-hidden="true">AL</AvatarFallback>
          </Avatar>
        </TimelineMarker>
        <TimelineConnector />
        <TimelineTitle>Avery Lane joined</TimelineTitle>
        <TimelineDescription>An avatar fills the marker.</TimelineDescription>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker>
          <Icon name="check" />
        </TimelineMarker>
        <TimelineConnector />
        <TimelineTitle>Design approved</TimelineTitle>
        <TimelineDescription>An icon.</TimelineDescription>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker>2</TimelineMarker>
        <TimelineConnector />
        <TimelineTitle>Second draft</TimelineTitle>
        <TimelineDescription>A number.</TimelineDescription>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker>A</TimelineMarker>
        <TimelineConnector />
        <TimelineTitle>Option A chosen</TimelineTitle>
        <TimelineDescription>A letter.</TimelineDescription>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker />
        <TimelineConnector />
        <TimelineTitle>Project started</TimelineTitle>
        <TimelineDescription>A dot, when it is left empty.</TimelineDescription>
      </TimelineItem>
    </Timeline>
  );
}
