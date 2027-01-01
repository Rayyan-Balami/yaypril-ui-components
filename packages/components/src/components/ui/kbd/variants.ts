import { cn } from "@/lib/ui/utils";

/** Height and text size of a key. */
export type KbdSize = "sm" | "default";

// Keycap: raised face with a thicker bottom edge. min-h so larger text grows the cap.
const base = [
  "inline-flex items-center justify-center whitespace-nowrap rounded-sm border border-b-[1.5px] border-b-border-strong/60 bg-muted px-1 py-0 font-sans font-normal leading-none text-foreground",
  "transition-colors motion-reduce:transition-none data-pressed:border-brand data-pressed:bg-brand data-pressed:text-brand-foreground",
];

const sizes: Record<KbdSize, string> = {
  sm: "min-h-4.5 min-w-4.5 text-[0.625rem]",
  default: "min-h-5 min-w-5 text-xs",
};

/** Classes for a keycap. */
export function kbdVariants(
  opts: { size?: KbdSize; class?: Parameters<typeof cn>[0] } = {},
) {
  const { size = "default" } = opts;
  return cn(base, sizes[size], opts.class);
}

/** Keys pressed together. */
export const kbdGroupClass =
  "inline-flex flex-wrap items-center gap-1 font-sans text-sm font-normal";
