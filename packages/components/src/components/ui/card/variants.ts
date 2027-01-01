/** Space inside and between the parts of a card. */
export type CardSize = "sm" | "default";

/** The box. An image placed first or last reaches the edge. */
export const cardClass =
  "group/card flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground data-[size=sm]:gap-4 data-[size=sm]:py-4 " +
  "has-[>:is(img,[data-slot=image-frame]):first-child]:overflow-hidden has-[>:is(img,[data-slot=image-frame]):first-child]:pt-0 has-[>:is(img,[data-slot=image-frame]):last-child]:overflow-hidden has-[>:is(img,[data-slot=image-frame]):last-child]:pb-0";

/** The title and what goes with it. */
export const cardHeaderClass =
  "grid auto-rows-min grid-cols-[1fr_auto] items-start gap-x-3 gap-y-1.5 px-6 group-data-[size=sm]/card:px-4 [.border-b]:pb-6 group-data-[size=sm]/card:[.border-b]:pb-4";

/** The title. */
export const cardTitleClass =
  "block col-start-1 text-base leading-snug font-semibold group-data-[size=sm]/card:text-sm";

/** A line under the title. */
export const cardDescriptionClass = "col-start-1 text-sm text-muted-foreground";

/** The header's end corner. */
export const cardActionClass =
  "block col-start-2 row-span-2 row-start-1 self-start justify-self-end";

/** What the card is about. */
export const cardContentClass =
  "block px-6 group-data-[size=sm]/card:px-4 text-sm";

/** The row of actions. */
export const cardFooterClass =
  "flex items-center gap-2 px-6 group-data-[size=sm]/card:px-4 [.border-t]:pt-6 group-data-[size=sm]/card:[.border-t]:pt-4";
