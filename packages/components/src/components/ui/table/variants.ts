/** The area that scrolls sideways when the table is wider than its place. */
export const tableScrollerClass =
  "block w-full overflow-x-auto outline-ring scrollbar-thin focus-visible:outline-2";

/** The table. */
export const tableClass = "w-full caption-bottom border-collapse text-sm";

/** The rows with the headings. */
export const tableHeaderClass = "[&_tr]:border-b";

/** The rows of data. */
export const tableBodyClass = "[&_tr:last-child]:border-0";

/** The rows at the end, such as a total. */
export const tableFooterClass =
  "border-t border-border bg-muted/50 font-medium";

/** A row. */
export const tableRowClass =
  "border-b border-border transition-colors hover:bg-accent/50 data-selected:bg-accent motion-reduce:transition-none";

/** A column heading. */
export const tableHeadClass =
  "h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-muted-foreground";

/** A cell. */
export const tableCellClass = "p-2 align-middle";

/** The name of the table, under it. */
export const tableCaptionClass = "mt-4 text-sm text-muted-foreground";
