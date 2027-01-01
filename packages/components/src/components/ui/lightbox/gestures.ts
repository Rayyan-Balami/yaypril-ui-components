/** Touch, mouse and trackpad on the open lightbox: swipe, pan, pinch, wheel and double click.
 * As in a photo app, a swipe changes the item and a pinch zooms, with one finger or two. */
import type { Zoom } from "./zoom";

/** Pixels a drag must travel along the item axis to count as a swipe. */
const SWIPE = 50;
/** Speed in pixels per millisecond above which a short drag still counts as a flick. */
const FLICK = 0.5;
/** Least pixels a flick must travel. */
const FLICK_MIN = 20;
/** Pixels two fingers must move apart or together before it counts as a pinch. */
const PINCH_MIN = 24;
/** Zoom below which the content counts as fitted: a stray pinch must not turn swipes into pans. */
const ZOOMED = 1.05;
/** Pixels a trackpad must scroll to count as a swipe. */
const WHEEL_SWIPE = 30;
/** Milliseconds without a wheel event after which the next one starts a new swipe. */
const WHEEL_PAUSE = 150;
/** Least milliseconds between two swipes that run into each other. */
const WHEEL_GAP = 200;
/** Least size of a wheel event that can start a swipe while the last one is still coasting. */
const WHEEL_PUSH = 5;
/** How many times its slowest a coasting swipe must speed up to be a new one. */
const WHEEL_RISE = 1.8;
/** The content: the only place that zooms and pans. */
export const CONTENT = '[data-slot="lightbox-frame"]';
/** The panels beside the content. */
const PANELS =
  '[data-slot="lightbox-sidebar"], [data-slot="lightbox-toolbar"], [data-slot="lightbox-nav"]';
/** The controls: a press on them is theirs, not a gesture on the content. */
export const CONTROLS = `[data-part$="-trigger"], ${PANELS}, [data-slot="lightbox-sidebar-backdrop"], [data-slot="lightbox-count"]`;

type GestureOptions = {
  zoom: Zoom;
  /** Which axes the items move along. */
  sideways: boolean;
  upDown: boolean;
  /** 1 in left-to-right text, -1 in right-to-left. */
  dir: () => number;
  /** Move to the previous (-1) or next (1) item. */
  step: (by: number, axis: "x" | "y") => void;
  /** Aborting it removes every listener. */
  signal: AbortSignal;
};

/**
 * Everything on `surface` but its controls is a gesture: one pointer swipes (or pans when
 * zoomed), two pinch.
 */
export function bindGestures(
  surface: HTMLElement,
  { zoom, sideways, upDown, dir, step, signal }: GestureOptions,
) {
  const points = new Map<number, { x: number; y: number }>();
  // True when the press that is down began on the content. Only that one zooms and pans.
  let onContent = false;
  let pinched = false;
  let start = { x: 0, y: 0, time: 0 };
  // Two fingers: where they began, where they were last, and whether they are pinching.
  let first = { gap: 1, x: 0, y: 0 };
  let last = first;
  let pinching = false;

  const zoomed = () => zoom.level > ZOOMED;

  const pair = () => {
    const [p, q] = [...points.values()];
    return {
      gap: Math.hypot(p.x - q.x, p.y - q.y) || 1,
      x: (p.x + q.x) / 2,
      y: (p.y + q.y) / 2,
    };
  };

  const down = (event: PointerEvent) => {
    const target = event.target as Element;
    // Only the main button drags: a right press opens the browser's menu.
    if (event.button !== 0 || target.closest(CONTROLS)) return;
    zoom.stop();
    points.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (points.size === 1) {
      onContent = !!target.closest(CONTENT);
      start = { x: event.clientX, y: event.clientY, time: event.timeStamp };
      pinched = false;
    } else if (points.size === 2) {
      pinched = true;
      pinching = false;
      first = last = pair();
    }
  };

  const move = (event: PointerEvent) => {
    const point = points.get(event.pointerId);
    if (!point) return;
    const dx = event.clientX - point.x;
    const dy = event.clientY - point.y;
    point.x = event.clientX;
    point.y = event.clientY;
    if (!onContent) return;
    if (points.size === 2) {
      const now = pair();
      // Fingers moving side by side are a swipe: nothing zooms until the gap really changes.
      // Swiping fingers drift apart a little, so the gap must also change more than they travel.
      const spread = Math.abs(now.gap - first.gap);
      pinching ||=
        zoomed() ||
        (spread > PINCH_MIN &&
          spread > Math.hypot(now.x - first.x, now.y - first.y));
      if (pinching) {
        zoom.at(now.x, now.y, (zoom.level * now.gap) / last.gap);
        zoom.drag(now.x - last.x, now.y - last.y);
      }
      last = now;
    } else if (zoomed()) {
      zoom.drag(dx, dy);
    }
  };

  // A swipe goes along an axis the Lightbox uses, whichever way the drag mostly went:
  // sideways like an album, up or down like a feed. A quick flick counts over a shorter distance.
  const swipe = (dx: number, dy: number, time: number) => {
    if (zoomed()) return;
    const across = Math.abs(dx) > Math.abs(dy);
    const reach = Math.abs(across ? dx : dy);
    const flick = reach >= FLICK_MIN && reach / (time || 1) >= FLICK;
    if (!(reach >= SWIPE || flick)) return;
    if (across && sideways) step((dx < 0 ? 1 : -1) * dir(), "x");
    else if (!across && upDown) step(dy < 0 ? 1 : -1, "y");
  };

  const up = (event: PointerEvent) => {
    if (!points.has(event.pointerId)) return;
    const time = event.timeStamp - start.time;
    // Two fingers that never pinched swipe as soon as the first one lifts.
    if (points.size === 2 && !pinching) {
      const end = pair();
      swipe(end.x - first.x, end.y - first.y, time);
    }
    points.delete(event.pointerId);
    if (points.size || pinched) return;
    swipe(event.clientX - start.x, event.clientY - start.y, time);
  };

  const cancel = (event: PointerEvent) => {
    points.delete(event.pointerId);
  };

  // One trackpad swipe sends a stream of wheel events, momentum included: it moves one item.
  const idle = {
    /** Pixels scrolled so far, along `across`. */
    sum: 0,
    across: false,
    /** Whether it has moved an item, and when. */
    done: false,
    at: 0,
    /** The event before this one, signed. */
    last: 0,
    /** Its fastest event, whether it has slowed since, and its slowest pace from then on. */
    peak: 0,
    slowed: false,
    low: 0,
    /** When the event before this one came. */
    time: 0,
  };
  let wheeled = { ...idle };

  // The next swipe can start while the last one is still coasting, with no pause to tell them
  // apart. Coasting only slows down, so a swipe that turns, or picks up speed again, is a new one.
  // A single event can be twice or half its neighbours, so it always takes two that agree.
  const pushedAgain = (along: number, across: boolean, time: number) => {
    const size = Math.abs(along);
    const last = Math.abs(wheeled.last);
    const both = Math.sign(along) === Math.sign(wheeled.last);
    const least = both ? Math.min(size, last) : 0;
    const most = Math.max(size, last);
    const turned = across !== wheeled.across || along * wheeled.sum < 0;
    const faster =
      wheeled.slowed &&
      least >= Math.max(wheeled.low * WHEEL_RISE, wheeled.low + 4);
    if (!wheeled.slowed) {
      wheeled.peak = Math.max(wheeled.peak, most);
      wheeled.slowed = most < wheeled.peak * 0.7;
      wheeled.low = most;
    } else if (!turned) wheeled.low = Math.min(wheeled.low, most);
    return (
      least >= WHEEL_PUSH && (turned || faster) && time - wheeled.at > WHEEL_GAP
    );
  };

  // A trackpad pinch arrives as a wheel with ctrl held: that zooms. A plain wheel is two
  // fingers swiping (or a mouse wheel): it changes the item, or pans when zoomed.
  // The sidebar scrolls as usual.
  const wheel = (event: WheelEvent) => {
    const target = event.target as Element;
    if (target.closest('[data-slot="lightbox-sidebar"]')) return;
    event.preventDefault();
    if (target.closest('[data-slot="lightbox-sidebar-backdrop"]')) return;
    if (event.ctrlKey) {
      if (target.closest(CONTENT))
        zoom.at(
          event.clientX,
          event.clientY,
          zoom.level * Math.exp(-event.deltaY * 0.01),
        );
      return;
    }
    // Some mice report lines, not pixels.
    const unit = event.deltaMode === 1 ? 40 : 1;
    const dx = event.deltaX * unit;
    const dy = event.deltaY * unit;
    if (zoomed()) return zoom.drag(-dx, -dy);
    const time = event.timeStamp;
    const across = Math.abs(dx) > Math.abs(dy);
    const along = across ? dx : dy;
    // Scrolling along an axis the items do not use is no swipe, and must not hold up the next.
    if (!(across ? sideways : upDown)) return;
    if (time - wheeled.time > WHEEL_PAUSE) wheeled = { ...idle };
    else if (wheeled.done && pushedAgain(along, across, time))
      wheeled = { ...idle, across, sum: wheeled.last };
    Object.assign(wheeled, { time, last: along });
    if (wheeled.done) return;
    if (across !== wheeled.across) Object.assign(wheeled, { across, sum: 0 });
    wheeled.sum += along;
    if (Math.abs(wheeled.sum) < WHEEL_SWIPE) return;
    Object.assign(wheeled, { done: true, at: time });
    step(Math.sign(wheeled.sum) * (across ? dir() : 1), across ? "x" : "y");
  };

  const doubleClick = (event: MouseEvent) => {
    if ((event.target as Element).closest(CONTENT))
      zoom.toggle(event.clientX, event.clientY);
  };

  surface.addEventListener("pointerdown", down, { signal });
  surface.addEventListener("pointermove", move, { signal });
  surface.addEventListener("pointerup", up, { signal });
  surface.addEventListener("pointercancel", cancel, { signal });
  surface.addEventListener("wheel", wheel, { passive: false, signal });
  surface.addEventListener("dblclick", doubleClick, { signal });

  return {
    /** Pixels between where the last press began and this event. */
    travel: (event: MouseEvent) =>
      Math.hypot(event.clientX - start.x, event.clientY - start.y),
  };
}
