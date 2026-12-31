import { Slider } from "@/components/ui/slider";

export function SliderDisabledDemo() {
  return (
    <Slider
      disabled
      defaultValue={40}
      aria-label="Volume"
      className="max-w-sm"
    />
  );
}
