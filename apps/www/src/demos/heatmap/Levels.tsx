import { Heatmap, HeatmapLegend } from "@/components/ui/heatmap";

const values = Array.from({ length: 16 * 7 }, (_, i) => (i * 7) % 13);

export function HeatmapLevelsDemo() {
  return (
    <Heatmap
      interactive
      levels={2}
      max={8}
      aria-label="Hours of focus per day, full colour from 8 hours"
      values={values}
    >
      <HeatmapLegend levels={2} less="0 h" more="8 h or more" />
    </Heatmap>
  );
}
