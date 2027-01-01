/** The window. What is in it fills its width. */
export const browserFrameClass =
  "@container block max-w-full overflow-hidden [contain-intrinsic-inline-size:36rem] rounded-xl border border-border bg-card " +
  "[&_img]:block [&_img]:h-auto [&_img]:w-full [&_video]:block [&_video]:h-auto [&_video]:w-full";

/** The title bar. It is drawn in cqw (1cqw is 1% of the frame's width) from a 1203px wide window, so it scales with the screenshot instead of keeping a fixed height. */
export const browserFrameHeaderClass =
  "grid h-[4.3cqw] grid-cols-[1fr_55.4cqw_1fr] items-center border-b border-border px-[1.8cqw] text-muted-foreground";

/** The address bar. */
export const browserFrameAddressClass =
  "relative flex h-[2.5cqw] items-center justify-center gap-[0.5cqw] rounded-sm bg-secondary px-[3cqw] text-[1cqw]";
