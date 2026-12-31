import { Slider } from "@/components/ui/slider";

export function SliderVerticalDemo() {
  return (
    <div className="flex h-48 gap-8">
      <Slider orientation="vertical" defaultValue={50} aria-label="Bass" />
      <Slider orientation="vertical" defaultValue={25} aria-label="Treble" />
    </div>
  );
}
