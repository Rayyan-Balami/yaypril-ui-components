"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

const shown = [
  ["Ada", "2026-11-10", "Nov 10", "Shipped the new onboarding flow."],
  ["Grace", "2026-11-09", "Nov 9", "Fixed the flaky upload test."],
];
const older = [
  ["Linus", "2026-11-08", "Nov 8", "Moved the docs to the new theme."],
  ["Margaret", "2026-11-07", "Nov 7", "Wrote the launch checklist."],
];

export function TimelineFeedDemo() {
  const [busy, setBusy] = useState(false);
  const [events, setEvents] = useState(shown);
  const loadMore = () => {
    setBusy(true);
    setTimeout(() => {
      setEvents([...shown, ...older]);
      setBusy(false);
    }, 600);
  };

  return (
    <div className="flex max-w-sm flex-col items-start gap-4">
      <Timeline feed busy={busy} aria-label="Team updates">
        {events.map(([author, date, time, text]) => (
          <TimelineItem key={date}>
            <TimelineMarker>{author[0]}</TimelineMarker>
            <TimelineConnector />
            <TimelineTitle>{author}</TimelineTitle>
            <TimelineTime dateTime={date}>{time}</TimelineTime>
            <TimelineDescription>{text}</TimelineDescription>
          </TimelineItem>
        ))}
      </Timeline>
      {events === shown && (
        <Button variant="outline" size="sm" disabled={busy} onClick={loadMore}>
          Load more
        </Button>
      )}
    </div>
  );
}
