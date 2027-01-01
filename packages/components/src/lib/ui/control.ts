/**
 * In a label, a checkbox, radio or switch takes exactly the first line, however the label is
 * aligned. The control sets `--control-size` to its own height.
 */
export const inLabelClass =
  "[:is(label,[data-slot=label])>&]:self-start [:is(label,[data-slot=label])>&]:my-[calc((1lh-var(--control-size))/2)]!";

/**
 * Room around a checkbox, radio or switch that can be pressed too. As wide as the padding of a
 * table cell. On a touch screen the SDK gives it more.
 */
export const hitAreaClass =
  "relative not-pointer-coarse:after:absolute not-pointer-coarse:after:-inset-2";
