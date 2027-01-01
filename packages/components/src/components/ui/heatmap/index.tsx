"use client";

import { announce, isRTL } from "@ui-sdk/core";
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  memo,
  type PointerEvent,
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/ui/utils";
import { cellAt, nextCell, placeReadout } from "./grid";
import { type HeatmapValue, heatmapCells, heatmapHeat } from "./scale";
import {
  type HeatmapSize,
  heatmapCellClass,
  heatmapClass,
  heatmapGridVariants,
  heatmapLegendClass,
  heatmapLegendSizeClass,
  heatmapReadoutClass,
  heatmapStepClass,
} from "./variants";

/** What the legend shows and changes. */
const LevelContext = createContext<{
  /** The level under the pointer in the legend, or else the pinned one. */
  shown: number | null;
  pinned: number | null;
  preview: (level: number | null) => void;
  pin: (level: number) => void;
}>({ shown: null, pinned: null, preview: () => {}, pin: () => {} });

/** The dimming a cell or a legend step of `level` shows. */
const dimmed = (shown: number | null, level: number) => ({
  "data-dim": shown !== null && shown !== level ? "" : undefined,
  "data-match": shown === level ? "" : undefined,
});

/** One cell. A year has hundreds, so each is drawn again only when it changes. */
const Cell = memo(function Cell({
  level,
  heat,
  title,
  active,
  ...dim
}: {
  level: number;
  heat: string;
  title?: string;
  active: boolean;
  "data-dim"?: string;
  "data-match"?: string;
}) {
  return (
    <div
      data-slot="heatmap-cell"
      data-level={level}
      data-active={active ? "" : undefined}
      {...dim}
      title={title}
      className={heatmapCellClass}
      style={{ "--heat": heat } as CSSProperties}
    />
  );
});

/** A grid of coloured cells, one for each value. Put a `HeatmapLegend` in it to explain the colours. */
function Heatmap({
  values,
  rows = 7,
  max,
  levels = 4,
  size = "default",
  interactive = false,
  onPinnedChange,
  onActiveChange,
  "aria-label": ariaLabel,
  className,
  children,
  ...props
}: Omit<ComponentProps<"div">, "role"> & {
  /** One entry per cell, filling each column from the top. `null` leaves a gap. */
  values: HeatmapValue[];
  /** What the chart shows and its headline, such as "Deploys per day, busiest in March". */
  "aria-label": string;
  /** Cells in each column. Defaults to 7. */
  rows?: number;
  /** The value drawn at full strength. Defaults to the largest value. */
  max?: number;
  /** Colour steps above empty. Defaults to 4. */
  levels?: number;
  /** Size of each cell. Defaults to "default". */
  size?: HeatmapSize;
  /** Read one cell at a time: hover, drag a finger across, or focus the grid and use the arrow keys. */
  interactive?: boolean;
  /** Called when a legend step is pinned, or let go. */
  onPinnedChange?: (level: number | null) => void;
  /** Called with the index of the cell being read, or null. */
  onActiveChange?: (index: number | null) => void;
  /** The legend. */
  children?: ReactNode;
}) {
  const [pinned, setPinned] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [touch, setTouch] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLDivElement>(null);
  const cells = useMemo(
    () => heatmapCells(values, levels, max),
    [values, levels, max],
  );
  const shown = hovered ?? pinned;

  const textOf = (index: number) =>
    cells[index] && (cells[index].label || String(cells[index].value));
  const read = (index: number | null) => {
    if (index === active || (index !== null && !cells[index])) return;
    setActive(index);
    onActiveChange?.(index);
  };
  const readAt = (event: PointerEvent<HTMLDivElement>) => {
    setTouch(event.pointerType !== "mouse");
    read(cellAt(event.currentTarget, rows, event.clientX, event.clientY));
  };
  const move = (key: string, rtl: boolean) => {
    const all = new Map(cells.flatMap((cell, i) => (cell ? [[i, cell]] : [])));
    const next = nextCell(key, { active, rows, rtl, cells: all });
    if (next === undefined) return false;
    setTouch(false);
    read(next);
    if (next !== active) announce(textOf(next) ?? "");
    return true;
  };

  const text = active === null ? null : textOf(active);
  useLayoutEffect(() => {
    const cell = active !== null && grid.current?.children[active];
    if (!(cell && readout.current)) return;
    // Written here, so the words stay while it fades out.
    readout.current.textContent = text ?? "";
    placeReadout(readout.current, cell as HTMLElement, touch);
  }, [active, text, touch]);

  // A press anywhere outside the grid closes the readout.
  const close = useRef(() => {});
  useEffect(() => {
    close.current = () => read(null);
  });
  useEffect(() => {
    if (!interactive) return;
    const outside = (event: Event) => {
      if (!grid.current?.contains(event.target as Node)) close.current();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [interactive]);

  return (
    <LevelContext
      value={{
        shown,
        pinned,
        preview: setHovered,
        pin(level) {
          const next = pinned === level ? null : level;
          setHovered(null);
          setPinned(next);
          onPinnedChange?.(next);
        },
      }}
    >
      <div
        data-slot="heatmap"
        data-size={size}
        className={cn(heatmapClass, className)}
        {...props}
      >
        {/* biome-ignore lint/a11y/useAriaPropsSupportedByRole: both of its roles take a name */}
        <div
          ref={grid}
          data-slot="heatmap-grid"
          role={interactive ? "application" : "img"}
          aria-label={ariaLabel}
          className={heatmapGridVariants({ size, interactive })}
          style={{
            width: `calc(${Math.ceil(cells.length / rows)} * var(--heatmap-track))`,
            gridTemplateRows: `repeat(${rows},auto)`,
          }}
          {...(interactive &&
            ({
              tabIndex: 0,
              onKeyDown(event) {
                if (event.key === "Escape") read(null);
                else if (move(event.key, isRTL(event.currentTarget)))
                  event.preventDefault();
              },
              onFocus(event) {
                if (
                  active === null &&
                  event.currentTarget.matches(":focus-visible")
                )
                  move("Home", false);
              },
              onBlur: () => read(null),
              onPointerDown(event) {
                if (event.pointerType === "mouse") return;
                event.currentTarget.setPointerCapture(event.pointerId);
                readAt(event);
              },
              onPointerMove(event) {
                // A finger reads only while it is down.
                if (
                  event.pointerType === "mouse" ||
                  event.currentTarget.hasPointerCapture(event.pointerId)
                )
                  readAt(event);
              },
              onPointerLeave(event) {
                if (event.pointerType === "mouse") read(null);
              },
            } satisfies ComponentProps<"div">))}
        >
          {cells.map((cell, index) =>
            cell ? (
              <Cell
                // biome-ignore lint/suspicious/noArrayIndexKey: a cell is its place
                key={index}
                level={cell.level}
                heat={cell.heat}
                title={interactive ? undefined : cell.label}
                active={index === active}
                {...dimmed(shown, cell.level)}
              />
            ) : (
              // biome-ignore lint/suspicious/noArrayIndexKey: a gap is its place
              <div key={index} data-slot="heatmap-gap" />
            ),
          )}
        </div>
        {children}
        {interactive && (
          <div
            ref={readout}
            data-slot="heatmap-readout"
            data-state={active === null ? "closed" : "open"}
            aria-hidden="true"
            className={heatmapReadoutClass}
          />
        )}
      </div>
    </LevelContext>
  );
}

/** The steps from empty to full. Hover one to see only its cells, and press it to keep them. */
function HeatmapLegend({
  levels = 4,
  size = "default",
  less = "Less",
  more = "More",
  className,
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  /** Match the heatmap's `levels`. Defaults to 4. */
  levels?: number;
  /** Match the heatmap's `size`. Defaults to "default". */
  size?: HeatmapSize;
  /** Text at the empty end. Defaults to "Less". */
  less?: string;
  /** Text at the full end. Defaults to "More". */
  more?: string;
}) {
  const { shown, pinned, preview, pin } = useContext(LevelContext);
  return (
    <div
      data-slot="heatmap-legend"
      data-size={size}
      className={cn(
        heatmapLegendClass,
        heatmapLegendSizeClass[size],
        className,
      )}
      onPointerLeave={() => preview(null)}
      {...props}
    >
      <span className="me-1">{less}</span>
      {Array.from({ length: levels + 1 }, (_, level) => (
        <button
          // biome-ignore lint/suspicious/noArrayIndexKey: a step is its level
          key={level}
          type="button"
          data-slot="heatmap-step"
          data-level={level}
          {...dimmed(shown, level)}
          aria-pressed={pinned === level}
          aria-label={
            level === 0
              ? "Show empty cells"
              : `Show level ${level} of ${levels}`
          }
          className={heatmapStepClass}
          style={{ "--heat": heatmapHeat(level, levels) } as CSSProperties}
          onPointerOver={(event) =>
            event.pointerType === "mouse" && preview(level)
          }
          onClick={() => pin(level)}
        />
      ))}
      <span className="ms-1">{more}</span>
    </div>
  );
}

export { Heatmap, HeatmapLegend };
