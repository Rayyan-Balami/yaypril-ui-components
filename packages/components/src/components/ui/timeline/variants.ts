import { cn } from "@/lib/ui/utils";

/** The list, down or across. */
export const timelineClass =
  "group/timeline flex min-w-0 flex-col text-sm data-[orientation=horizontal]:flex-row";

/** One event. The first column is the line. Everything but the marker and connector goes beside it. */
export const timelineItemClass = cn(
  "relative grid min-w-0 grid-cols-[1.75rem_minmax(0,1fr)] content-start gap-x-3 pb-6 outline-none *:col-start-2 last:pb-0 focus-visible:*:data-[slot=timeline-marker]:ring-2 focus-visible:*:data-[slot=timeline-marker]:ring-ring",
  "group-data-[orientation=horizontal]/timeline:flex-1 group-data-[orientation=horizontal]/timeline:pe-4 group-data-[orientation=horizontal]/timeline:pb-0 group-data-[orientation=horizontal]/timeline:grid-cols-1 group-data-[orientation=horizontal]/timeline:*:col-start-1",
);

/** A dot, unless it is given a number, a letter, an icon or an avatar, which fills it. */
export const timelineMarkerClass = cn(
  "col-start-1! row-start-1 flex size-7 items-center justify-center rounded-full border border-transparent bg-muted text-xs font-medium text-foreground [&_svg:not([class*='size-'])]:size-3.5 *:data-[slot=avatar]:size-full *:data-[slot=avatar]:border-0",
  "data-complete:bg-primary data-complete:text-primary-foreground data-current:border-foreground data-upcoming:text-muted-foreground",
);

/** The dot. */
export const timelineDotClass =
  "size-2 rounded-full bg-muted-foreground/30 [[data-complete]>&]:bg-current [[data-current]>&]:bg-current";

/** The line to the next event, so the last one has none. */
export const timelineConnectorClass = cn(
  "absolute start-3.5 top-8 bottom-1 col-start-1! block w-px bg-border data-complete:bg-foreground",
  "group-data-[orientation=horizontal]/timeline:start-8 group-data-[orientation=horizontal]/timeline:end-1 group-data-[orientation=horizontal]/timeline:top-3.5 group-data-[orientation=horizontal]/timeline:bottom-auto group-data-[orientation=horizontal]/timeline:h-px group-data-[orientation=horizontal]/timeline:w-auto",
  "in-[[data-slot=timeline-item]:last-child]:hidden",
);

/** What happened. */
export const timelineTitleClass =
  "flex min-h-7 min-w-0 flex-col justify-center font-medium group-data-[orientation=horizontal]/timeline:mt-2";

/** When it happened. */
export const timelineTimeClass = "block text-xs text-muted-foreground";

/** More about it. */
export const timelineDescriptionClass = "block text-muted-foreground";
