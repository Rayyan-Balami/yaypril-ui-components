/** Laid out but transparent until it loads, so a lazy image still starts loading. Without scripting it is shown at once. */
export const imageClass =
  "opacity-0 transition-opacity duration-300 data-[loading-status=loaded]:opacity-100 noscript:opacity-100 motion-reduce:transition-none";

/** With `priority` it paints as soon as it arrives, without waiting for a script. Only a broken one is hidden. */
export const imagePriorityClass = "data-[loading-status=error]:opacity-0";

/** The box around an image with a placeholder or a fallback. It takes your classes, and the image fills it. */
export const imageFrameClass =
  "group/image relative block w-full overflow-hidden object-cover";

/** An image in its frame, cropped as the classes of the frame say. */
export const imageFramedClass =
  "relative block size-full [object-fit:inherit] [object-position:inherit]";

/** Under the image, until that has faded in over it. */
const placeholderClass =
  "absolute inset-0 size-full transition-[visibility] delay-300 group-has-data-[loading-status=error]/image:invisible group-has-data-[loading-status=loaded]/image:invisible motion-reduce:transition-none";

/** A grey box that pulses. */
export const imageSkeletonClass = `${placeholderClass} animate-pulse bg-secondary motion-reduce:animate-none`;

/** A tiny picture, blurred. It is larger than the frame, so its soft edges are cut off. */
export const imageBlurClass = `${placeholderClass} scale-125 blur-lg [object-fit:inherit] [object-position:inherit]`;

/** In the place of a broken image. */
export const imageFallbackClass =
  "absolute inset-0 hidden items-center justify-center bg-muted text-sm text-muted-foreground group-has-data-[loading-status=error]/image:flex [&_svg:not([class*='size-'])]:size-6";
