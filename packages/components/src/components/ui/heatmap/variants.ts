import { cn } from "@/lib/ui/utils";

/** Cell size. */
export type HeatmapSize = "sm" | "default" | "lg";

// The grid has no gap of its own. A column is one cell plus one gap wide, and each cell keeps half a
// gap on every side as a margin in percent, so cells and gaps shrink together on a narrow screen.
// Sizes are in rem, so they scale with the text size.
/** Track, gap and inset for the grid, by size. */
const heatmapSizeClass: Record<HeatmapSize, string> = {
  sm: "[--heatmap-track:0.75rem] [--heatmap-gap:2px] [--heatmap-inset:8.3333%]",
  default:
    "[--heatmap-track:0.9375rem] [--heatmap-gap:3px] [--heatmap-inset:10%]",
  lg: "[--heatmap-track:1.25rem] [--heatmap-gap:4px] [--heatmap-inset:10%]",
};
/** Cell size and gap for the legend, matching the grid. */
export const heatmapLegendSizeClass: Record<HeatmapSize, string> = {
  sm: "gap-0.5 [--heatmap-cell:0.625rem]",
  default: "gap-[3px] [--heatmap-cell:0.75rem]",
  lg: "gap-1 [--heatmap-cell:1rem]",
};

/**
 * A cell. It opts out of the squircle, for a theme that has one. It mixes the empty colour
 * towards the hot one by --heat. Only colour, border and opacity change over time, so a
 * hovered cell does not move its neighbours.
 */
export const heatmapCellClass =
  "m-(--heatmap-inset) block aspect-square rounded-[35%] border no-squircle bg-[color-mix(in_oklab,var(--heatmap,var(--foreground))_var(--heat),var(--heatmap-empty,var(--muted)))] transition-[background-color,border-color,opacity] motion-reduce:transition-none data-dim:opacity-30 data-match:border-border-strong data-active:outline-1 data-active:outline-offset-1 data-active:outline-foreground/25";

/** The hover readout: the same dark hint as a tooltip. */
export const heatmapReadoutClass =
  "pointer-events-none absolute top-0 left-0 z-50 block w-max max-w-64 rounded-md bg-foreground px-3 py-1.5 text-xs leading-snug font-normal text-background tabular-nums opacity-0 transition-opacity motion-reduce:transition-none data-[state=open]:opacity-100";

/** The chart: the grid, and the legend under it. */
export const heatmapClass =
  "relative inline-flex max-w-full flex-col gap-3 align-top";

/** The grid. Its width is set, not left to the content, so the negative margin cannot squeeze the columns. */
export const heatmapGridVariants = (opts: {
  size: HeatmapSize;
  interactive: boolean;
}) =>
  cn(
    "-m-[calc(var(--heatmap-gap)/2)] grid max-w-[calc(100%+var(--heatmap-gap))] auto-cols-[minmax(0,1fr)] grid-flow-col self-start",
    heatmapSizeClass[opts.size],
    opts.interactive &&
      "touch-pan-y rounded-[4px] outline-offset-4 outline-ring select-none focus-visible:outline-2",
  );

/** The steps from empty to full. */
export const heatmapLegendClass =
  "inline-flex items-center text-xs text-muted-foreground";

/** One of them, to press. */
export const heatmapStepClass = cn(
  heatmapCellClass,
  "m-0 w-(--heatmap-cell) shrink-0 cursor-pointer p-0 outline-offset-2 outline-ring focus-visible:outline-2",
);
