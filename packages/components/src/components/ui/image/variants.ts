/** Laid out but transparent until it loads, so a lazy image still starts loading. Without scripting it is shown at once. */
export const imageClass =
  "opacity-0 transition-opacity duration-300 data-loaded:opacity-100 noscript:opacity-100 motion-reduce:transition-none";
