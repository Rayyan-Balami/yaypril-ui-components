import { isRTL } from "@ui-sdk/core";

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

/** The cell or gap nearest the pointer, so a finger just off the grid still reads. */
export function cellAt(grid: HTMLElement, rows: number, x: number, y: number) {
  const box = grid.getBoundingClientRect();
  const cols = Math.ceil(grid.children.length / rows);
  // Columns run from the right in a right-to-left page.
  const along = isRTL(grid) ? box.right - x : x - box.left;
  const col = clamp(Math.floor((along / box.width) * cols), 0, cols - 1);
  const row = clamp(
    Math.floor(((y - box.top) / box.height) * rows),
    0,
    rows - 1,
  );
  return col * rows + row;
}

/** Centre the readout over the cell, or under it when there is no room above. Under a finger it sits further away, clear of it. */
export function placeReadout(
  readout: HTMLElement,
  cell: HTMLElement,
  touch: boolean,
) {
  const gutter = touch ? 14 : 6;
  const box = cell.getBoundingClientRect();
  const origin = readout.parentElement?.getBoundingClientRect() ?? box;
  const width = readout.offsetWidth;
  const height = readout.offsetHeight;
  const left = clamp(
    box.left + box.width / 2 - width / 2,
    8,
    document.documentElement.clientWidth - width - 8,
  );
  const above = box.top - height - gutter;
  const top = above < 8 ? box.bottom + gutter : above;
  readout.style.transform = `translate(${Math.round(left - origin.left)}px, ${Math.round(top - origin.top)}px)`;
}

/** The cell a key leads to, as column * rows + row, skipping the gaps. Nothing when the key is not one of ours. */
export function nextCell(
  key: string,
  at: {
    active: number | null;
    rows: number;
    rtl: boolean;
    /** The cells by index, without the gaps. */
    cells: Map<number, unknown>;
  },
) {
  const { active, rows, rtl, cells } = at;
  const first = Math.min(...cells.keys());
  const last = Math.max(...cells.keys());
  const ahead = rtl ? -rows : rows;
  const step = {
    ArrowUp: -1,
    ArrowDown: 1,
    ArrowLeft: -ahead,
    ArrowRight: ahead,
  }[key];
  if (key === "Home") return first;
  if (key === "End") return last;
  if (step === undefined) return;
  if (active === null) return first;
  // Up and down stay in their column.
  const column = Math.floor(active / rows);
  const inReach = (i: number) =>
    i >= 0 &&
    i <= last &&
    (Math.abs(step) > 1 || Math.floor(i / rows) === column);
  let next = active + step;
  while (inReach(next) && !cells.has(next)) next += step;
  return inReach(next) ? next : active;
}
