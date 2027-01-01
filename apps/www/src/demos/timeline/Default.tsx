import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

const events = [
  [
    "Deployed to production",
    "2026-11-10T14:32",
    "Today, 2:32 PM",
    "Version 2.4.1 is live in every region.",
  ],
  [
    "Checks passed",
    "2026-11-10T14:20",
    "Today, 2:20 PM",
    "312 tests and the size budget.",
  ],
  [
    "Review requested",
    "2026-11-09T17:05",
    "Yesterday, 5:05 PM",
    "Grace and Linus were asked to review.",
  ],
] as const;

export function TimelineDemo() {
  return (
    <Timeline aria-label="Activity" className="max-w-sm">
      {events.map(([title, date, time, text]) => (
        <TimelineItem key={title}>
          <TimelineMarker />
          <TimelineConnector />
          <TimelineTitle>{title}</TimelineTitle>
          <TimelineTime dateTime={date}>{time}</TimelineTime>
          <TimelineDescription>{text}</TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
