/** "icon" puts the media in a tile. "default" leaves it as it is, for an avatar or a picture. */
export type EmptyMediaVariant = "default" | "icon";

/** The media above an empty state's title. */
export const emptyMediaClass: Record<EmptyMediaVariant, string> = {
  default: "mb-2 flex shrink-0 items-center justify-center",
  icon: "mb-2 flex shrink-0 items-center justify-center size-10 rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6",
};

/** The box. */
export const emptyClass =
  "flex w-full min-w-0 flex-col items-center justify-center gap-6 rounded-xl border border-dashed border-border p-6 md:p-12 text-center text-balance";

/** The media, the title and the description. */
export const emptyHeaderClass = "flex max-w-sm flex-col items-center gap-2";

/** The title. */
export const emptyTitleClass = "block text-lg font-medium tracking-tight";

/** A line under the title. */
export const emptyDescriptionClass = "text-sm text-muted-foreground";

/** The next step. */
export const emptyContentClass =
  "flex max-w-sm flex-wrap items-center justify-center gap-2";
