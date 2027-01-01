"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  createTimelineController,
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

const steps = [
  [
    "ordered",
    "complete",
    "Ordered",
    "2026-11-01",
    "Nov 1",
    "Done. We got your order.",
  ],
  [
    "shipped",
    "current",
    "Shipped",
    "2026-11-03",
    "Nov 3",
    "In progress. It is with the carrier.",
  ],
  [
    "delivered",
    "upcoming",
    "Delivered",
    "2026-11-05",
    "Nov 5",
    "Not yet. Expected Thursday.",
  ],
] as const;

export function TimelineStatusDemo() {
  const [controller] = useState(createTimelineController);

  return (
    <div className="flex max-w-sm flex-col items-start gap-4">
      <Button
        variant="outline"
        size="sm"
        onClick={() => controller.focus("shipped")}
      >
        Go to current step
      </Button>
      <Timeline controller={controller} aria-label="Order status">
        {steps.map(([value, status, title, date, time, text], index) => (
          <TimelineItem key={value} value={value} status={status}>
            <TimelineMarker>
              {status === "complete" ? <Icon name="check" /> : index + 1}
            </TimelineMarker>
            <TimelineConnector />
            <TimelineTitle>{title}</TimelineTitle>
            <TimelineTime dateTime={date}>{time}</TimelineTime>
            <TimelineDescription>{text}</TimelineDescription>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
