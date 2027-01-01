import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

export function TimelineHeadingsDemo() {
  return (
    <Timeline aria-label="Changelog" className="max-w-sm">
      <TimelineItem>
        <TimelineMarker />
        <TimelineConnector />
        <TimelineTitle>
          <h3>Version 2.4</h3>
        </TimelineTitle>
        <TimelineTime dateTime="2026-10-28">October 28</TimelineTime>
        <TimelineDescription>
          Faster search.{" "}
          <a
            className="text-foreground underline underline-offset-4"
            href="#examples"
          >
            More on 2.4
          </a>
        </TimelineDescription>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker />
        <TimelineConnector />
        <TimelineTitle>
          <h3>Version 2.3</h3>
        </TimelineTitle>
        <TimelineTime dateTime="2026-09-30">September 30</TimelineTime>
        <TimelineDescription>
          Shared links.{" "}
          <a
            className="text-foreground underline underline-offset-4"
            href="#examples"
          >
            More on 2.3
          </a>
        </TimelineDescription>
      </TimelineItem>
    </Timeline>
  );
}
