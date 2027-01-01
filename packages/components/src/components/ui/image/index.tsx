"use client";

import {
  type ComponentProps,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/ui/utils";
import { imageClass } from "./variants";

type ImageProps = ComponentProps<"img"> & {
  /** What the image shows, or "" when it is decoration. */
  alt: string;
};

/** False for a broken image too. */
const isLoaded = (image: HTMLImageElement | null) =>
  Boolean(image?.complete && image.naturalWidth);

/** An image that fades in once it has loaded. A broken one stays transparent: there is no broken-image icon. */
function Image({ alt, className, onLoad, onError, ref, ...props }: ImageProps) {
  const own = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  useImperativeHandle(ref, () => own.current as HTMLImageElement);

  // A cached image may have loaded before this ran.
  useEffect(() => setLoaded(isLoaded(own.current)), []);

  return (
    <img
      ref={own}
      data-slot="image"
      data-loaded={loaded ? "" : undefined}
      alt={alt}
      className={cn(imageClass, className)}
      // These also run when src changes later, so a broken new image is hidden.
      onLoad={(event) => {
        setLoaded(isLoaded(event.currentTarget));
        onLoad?.(event);
      }}
      onError={(event) => {
        setLoaded(isLoaded(event.currentTarget));
        onError?.(event);
      }}
      {...props}
    />
  );
}

export { Image };
