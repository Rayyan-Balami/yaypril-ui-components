"use client";

import { type RenderProp, renderElement } from "@ui-sdk/react/primitive";
import {
  type ComponentProps,
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/ui/utils";
import {
  imageBlurClass,
  imageClass,
  imageFallbackClass,
  imageFrameClass,
  imageFramedClass,
  imagePriorityClass,
  imageSkeletonClass,
} from "./variants";

type ImageProps = Omit<ComponentProps<"img">, "placeholder"> &
  (
    | {
        /** What the image shows, or "" when it is decoration. With `render`, give it to that one. */
        alt: string;
      }
    | { render: RenderProp }
  ) & {
    /** What shows while it loads: "skeleton", or the URL of a tiny picture to blur. */
    placeholder?: "skeleton" | (string & {});
    /** What shows in the place of a broken image, such as an `Icon`. */
    fallback?: ReactNode;
    /** For the picture at the top of a page: it loads first and shows as it arrives, with no fade. */
    priority?: boolean;
    /** Another image component to draw it with, such as the one of Next.js. */
    render?: RenderProp;
  };

/** What has become of it so far. */
function read({ complete, naturalWidth }: HTMLImageElement) {
  if (!complete) return "loading";
  return naturalWidth ? "loaded" : "error";
}

/** An image that fades in once it has loaded, unless it has `priority`. A broken one never shows: there is no broken-image icon. */
function Image({
  className,
  placeholder,
  fallback,
  priority,
  render,
  onLoad,
  onError,
  ref,
  ...props
}: ImageProps) {
  const own = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<ReturnType<typeof read>>("loading");
  useImperativeHandle(ref, () => own.current as HTMLImageElement);

  // A cached image may have loaded, or failed, before this ran.
  useEffect(() => {
    if (own.current) setStatus(read(own.current));
  }, []);

  const framed = Boolean(placeholder || fallback);
  const image = renderElement(
    "img",
    {
      "data-slot": "image",
      "data-loading-status": status,
      className: cn(
        priority ? imagePriorityClass : imageClass,
        framed ? imageFramedClass : className,
      ),
      ...(priority && { loading: "eager", fetchPriority: "high" }),
      // These also run when src changes later, so a broken new image is hidden.
      onLoad: (event: SyntheticEvent<HTMLImageElement>) => {
        setStatus(read(event.currentTarget));
        onLoad?.(event);
      },
      onError: (event: SyntheticEvent<HTMLImageElement>) => {
        setStatus(read(event.currentTarget));
        onError?.(event);
      },
      ...props,
      ref: own,
    },
    render,
  );
  if (!framed) return image;

  return (
    <span data-slot="image-frame" className={cn(imageFrameClass, className)}>
      {placeholder === "skeleton" ? (
        <span className={imageSkeletonClass} />
      ) : (
        placeholder && (
          <img src={placeholder} alt="" className={imageBlurClass} />
        )
      )}
      {image}
      {fallback && (
        <span data-slot="image-fallback" className={imageFallbackClass}>
          {fallback}
        </span>
      )}
    </span>
  );
}

export { Image };
