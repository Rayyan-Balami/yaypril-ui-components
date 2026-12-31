import {
  SliderControl,
  SliderIndicator,
  Slider as SliderPrimitive,
  SliderThumb,
  SliderTrack,
  SliderValue as SliderValuePrimitive,
} from "@ui-sdk/react/slider";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/ui/utils";
import {
  sliderClass,
  sliderControlClass,
  sliderIndicatorClass,
  sliderThumbClass,
  sliderTrackClass,
  sliderValueClass,
} from "./variants";

/** Picks a number, or a range when its value is a list, with a thumb for each number. */
function Slider({
  className,
  children,
  thumbLabels,
  "aria-label": ariaLabel,
  ...props
}: ComponentProps<typeof SliderPrimitive> & {
  className?: string;
  children?: ReactNode;
  /** The name of each thumb of a range, for screen readers. Two are "Minimum" and "Maximum" by default. */
  thumbLabels?: string[];
}) {
  const values = [props.value ?? props.defaultValue ?? props.min ?? 0].flat();
  const range = values.length > 1;
  const labels =
    thumbLabels ??
    (range ? (values.length === 2 ? ["Minimum", "Maximum"] : []) : [ariaLabel]);
  return (
    <SliderPrimitive
      thumbAlignment="edge"
      {...props}
      aria-label={range ? ariaLabel : undefined}
      className={cn(sliderClass, className)}
    >
      {children}
      <SliderControl className={sliderControlClass}>
        <SliderTrack className={sliderTrackClass}>
          <SliderIndicator className={sliderIndicatorClass} />
          {values.map((_, index) => (
            <SliderThumb
              // biome-ignore lint/suspicious/noArrayIndexKey: a thumb is known by its place.
              key={index}
              index={index}
              aria-label={labels[index]}
              className={sliderThumbClass}
            />
          ))}
        </SliderTrack>
      </SliderControl>
    </SliderPrimitive>
  );
}

/** The value as text. Put it inside the slider, where it shows above the rail. */
function SliderValue({
  className,
  ...props
}: ComponentProps<typeof SliderValuePrimitive> & { className?: string }) {
  return (
    <SliderValuePrimitive
      {...props}
      className={cn(sliderValueClass, className)}
    />
  );
}

export { Slider, SliderValue };
