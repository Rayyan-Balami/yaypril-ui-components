import { Heatmap } from "@/components/ui/heatmap";

const values = Array.from({ length: 16 * 7 }, (_, i) => {
  const value = (i * 5) % 9;
  return { value, label: `${value} deploys on day ${i + 1}` };
});

export function HeatmapStaticDemo() {
  return <Heatmap aria-label="Deploys per day over 16 weeks" values={values} />;
}
