import { cn } from "@/lib/ui/utils";

/** The box it is in, which has its size before it has loaded. */
export const emojiPickerClass =
  "block h-80 w-72 max-w-full overflow-hidden bg-popover text-popover-foreground";

/** The variables emoji-picker-element is styled with, from the theme. */
export const emojiPickerElementClass = cn(
  "size-full [color-scheme:inherit] [--border-size:0px] [--input-border-size:0px] [--num-columns:8]",
  "[&::part(list)]:scroll-fade-y",
  "[--background:var(--popover)] [--border-color:var(--border)] [--outline-color:var(--ring)]",
  "[--button-active-background:var(--accent)] [--button-hover-background:var(--accent)]",
  "[--category-font-color:var(--muted-foreground)] [--category-font-size:0.75rem]",
  "[--input-font-color:var(--popover-foreground)] [--input-font-size:0.875rem] pointer-coarse:[--input-font-size:1rem] [--input-placeholder-color:var(--muted-foreground)]",
  "[--emoji-padding:0.3125rem] [--emoji-size:1.25rem] [--category-emoji-padding:0.3125rem] [--category-emoji-size:1rem]",
);
