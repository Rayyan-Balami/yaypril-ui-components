import { Heatmap, HeatmapLegend } from "@/components/ui/heatmap";

const values = Array.from({ length: 12 * 7 }, (_, i) => (i * 3) % 11);

export function HeatmapSizesDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Heatmap
          key={size}
          size={size}
          aria-label={`Visits per day, ${size} cells`}
          values={values}
        >
          <HeatmapLegend size={size} />
        </Heatmap>
      ))}
    </div>
  );
}
