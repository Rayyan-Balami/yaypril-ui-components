import { type ComponentProps, useCallback, useState } from "react";
import { cn } from "@/lib/utils";

export function Image({ className, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  // Also runs on mount: a cached image has loaded by then.
  const read = useCallback((img: HTMLImageElement | null) => {
    if (img) setLoaded(img.complete && img.naturalWidth > 0);
  }, []);

  return (
    <img
      {...props}
      ref={read}
      onLoad={(event) => read(event.currentTarget)}
      onError={(event) => read(event.currentTarget)}
      data-slot="image"
      data-loaded={loaded || undefined}
      className={cn(
        "opacity-0 transition-opacity duration-(--duration-fade)",
        "data-loaded:opacity-100 motion-reduce:transition-none",
        className,
      )}
    />
  );
}

type ImageProps = ComponentProps<"img"> & { src: string; alt: string };
