import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Slider, SliderValue } from "@/components/ui/slider";

export function SliderValueDemo() {
  return (
    <Field className="w-full max-w-sm">
      <Slider defaultValue={60}>
        <div className="flex items-center justify-between">
          <FieldLabel>Brightness</FieldLabel>
          <SliderValue />
        </div>
      </Slider>
      <FieldDescription>How bright the screen is.</FieldDescription>
    </Field>
  );
}
