import {
  Timeline,
  TimelineConnector,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

const milestones = [
  ["Kickoff", "2026-01", "January"],
  ["Design", "2026-03", "March"],
  ["Beta", "2026-06", "June"],
  ["Launch", "2026-09", "September"],
] as const;

export function TimelineHorizontalDemo() {
  return (
    <Timeline
      orientation="horizontal"
      loop={false}
      aria-label="Roadmap"
      className="w-full max-w-lg"
    >
      {milestones.map(([title, date, time]) => (
        <TimelineItem key={title}>
          <TimelineMarker />
          <TimelineConnector />
          <TimelineTitle>{title}</TimelineTitle>
          <TimelineTime dateTime={date}>{time}</TimelineTime>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
