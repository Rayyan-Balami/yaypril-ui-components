import { cn } from "@/lib/ui/utils";

/** The row, in the middle of the page. */
export const paginationClass = "mx-auto flex w-full justify-center";

/** The pages and steps. They wrap where there is no room. */
export const paginationListClass =
  "m-0 flex list-none flex-wrap items-center gap-1 p-0";

/** A page: a ghost button as wide as its number needs. The current one has a border. */
export const paginationLinkClass = cn(
  "min-w-9 shrink-0 px-2 tabular-nums",
  "data-current:border-input data-current:bg-card",
);

/** Previous, Next, First and Last. Their text gives way to the icon on a small screen. */
export const paginationStepClass =
  "shrink-0 px-3 max-sm:w-9 max-sm:px-0 max-sm:[&>span]:sr-only";

/** The gap between two pages that do not follow each other. */
export const paginationEllipsisClass =
  "flex size-9 items-center justify-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4";
