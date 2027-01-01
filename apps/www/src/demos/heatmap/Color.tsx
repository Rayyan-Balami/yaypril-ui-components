import { Heatmap, HeatmapLegend } from "@/components/ui/heatmap";

const values = Array.from({ length: 16 * 7 }, (_, i) => (i * 5) % 12);

export function HeatmapColorDemo() {
  return (
    <Heatmap
      className="[--heatmap:var(--destructive)]"
      aria-label="Failed builds per day over 16 weeks"
      values={values}
    >
      <HeatmapLegend className="self-end" />
    </Heatmap>
  );
}
