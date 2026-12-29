import type { JSX } from "@solidjs/web";
import { createSignal, omit, onSettled } from "solid-js";
import { cn } from "@/lib/utils";

export function Image(props: ImageProps) {
  const [loaded, setLoaded] = createSignal(false);
  let img!: HTMLImageElement;
  const read = () => {
    setLoaded(img.complete && img.naturalWidth > 0);
  };
  // A cached image has loaded by then.
  onSettled(read);

  return (
    <img
      {...omit(props, "class")}
      ref={img}
      onLoad={read}
      onError={read}
      data-slot="image"
      data-loaded={loaded() || undefined}
      class={cn(
        "opacity-0 transition-opacity duration-(--duration-fade)",
        "data-loaded:opacity-100 motion-reduce:transition-none",
        props.class,
      )}
    />
  );
}

type ImageProps = JSX.IntrinsicElements["img"] & { src: string; alt: string };
