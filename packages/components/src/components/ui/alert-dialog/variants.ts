import { cn } from "@/lib/ui/utils";

/** Width of the panel. "sm" is for a short question, with its two answers side by side. */
export type AlertDialogSize = "sm" | "default";

/** Look and motion of the panel, the same as a dialog's. */
export const alertDialogContentClass = cn(
  "group/alert-dialog-content gap-6 rounded-lg wrap-break-word data-[size=sm]:w-[min(20rem,calc(100%-2rem))]",
  "origin-(--transform-origin) data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:scale-96 data-ending-style:opacity-0",
  "transition-[opacity,scale] motion-reduce:transition-none",
);

/** The dim layer under the panel. */
export const alertDialogBackdropClass = cn(
  "bg-black/50 backdrop-blur-xs data-starting-style:opacity-0 data-ending-style:opacity-0",
  "transition-opacity motion-reduce:transition-none",
);

/** The question and its explanation. In the middle on a small screen, and beside the media on a larger one. */
export const alertDialogHeaderClass = cn(
  "grid place-items-center gap-2 text-center *:data-[slot=alert-dialog-description]:m-0",
  "sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-start",
  "sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-cols-[auto_1fr] sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:gap-x-4",
);

/** The square that holds an icon or a picture. */
export const alertDialogMediaClass = cn(
  "mb-2 inline-flex size-12 items-center justify-center rounded-md bg-muted [&_svg:not([class*='size-'])]:size-6",
  "sm:group-data-[size=default]/alert-dialog-content:row-span-2 sm:group-data-[size=default]/alert-dialog-content:mb-0",
);

/** The question. */
export const alertDialogTitleClass = "text-lg leading-snug";

/** What will happen. */
export const alertDialogDescriptionClass = "text-sm text-pretty";

/** The answers, the main one last. */
export const alertDialogFooterClass = cn(
  "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
  "group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2",
);
