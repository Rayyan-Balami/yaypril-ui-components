import { Slider } from "@/components/ui/slider";

export function SliderRangeDemo() {
  return (
    <Slider
      defaultValue={[20, 80]}
      step={5}
      aria-label="Price"
      thumbLabels={["Lowest price", "Highest price"]}
      className="max-w-sm"
    />
  );
}
