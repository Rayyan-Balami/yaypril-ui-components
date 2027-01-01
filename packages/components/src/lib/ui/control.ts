/**
 * In a label, or beside a FieldContent, a checkbox, radio or switch takes exactly the first line,
 * however the rest is aligned. The control sets `--control-size` to its own height.
 */
export const firstLineClass =
  "[[data-slot=field]:has(>[data-slot=field-content])>&]:my-[calc((1.25rem-var(--control-size))/2)] [:is(label,[data-slot=label])>&]:self-start [:is(label,[data-slot=label])>&]:my-[calc((1lh-var(--control-size))/2)]!";

/**
 * Room around a checkbox, radio or switch that can be pressed too. As wide as the padding of a
 * table cell. On a touch screen it is as large as a finger.
 */
export const hitAreaClass =
  "relative after:absolute after:-inset-2 pointer-coarse:after:inset-[min(0px,calc((100%-2.75rem)/2))]";

/** On a touch screen a button can be pressed a little above and below it too, so a small one is easy to hit. */
export const touchTargetClass =
  "relative pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:inset-y-[min(0px,calc((100%-2.75rem)/2))]";
