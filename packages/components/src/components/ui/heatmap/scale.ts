/** A cell with its own hover text, such as "12 deploys on 3 March". */
type HeatmapCell = {
  value: number | null;
  label?: string;
};
/** One cell: a number, a cell with its own hover text, or null for a gap. */
export type HeatmapValue = number | null | HeatmapCell;

/** Which step a value falls in: 0 for nothing, 1 to `levels` for the rest. */
function heatmapLevel(value: number, max: number, levels: number) {
  if (!(value > 0) || !(max > 0)) return 0;
  return Math.min(levels, Math.max(1, Math.ceil((value / max) * levels)));
}

/** How far a step is mixed towards the hot colour. Step 1 starts at 28%, so it stands apart from empty. */
export function heatmapHeat(level: number, levels: number) {
  if (level <= 0) return "0%";
  if (levels <= 1) return "100%";
  return `${Math.round(28 + (72 * (level - 1)) / (levels - 1))}%`;
}

/** What is drawn for each value: its level, how hot that is, and its text. Gaps are null. */
export function heatmapCells(
  values: HeatmapValue[],
  levels: number,
  max?: number,
) {
  // NaN and Infinity would break the scale, so they are gaps like null.
  const cells = values.map((entry) => {
    const cell = typeof entry === "object" && entry ? entry : { value: entry };
    return typeof cell.value === "number" && Number.isFinite(cell.value)
      ? { ...cell, value: cell.value }
      : null;
  });
  const top = max ?? Math.max(0, ...cells.map((cell) => cell?.value ?? 0));
  return cells.map((cell) => {
    if (!cell) return null;
    const level = heatmapLevel(cell.value, top, levels);
    return {
      level,
      heat: heatmapHeat(level, levels),
      value: cell.value,
      label: "label" in cell ? cell.label : undefined,
    };
  });
}
