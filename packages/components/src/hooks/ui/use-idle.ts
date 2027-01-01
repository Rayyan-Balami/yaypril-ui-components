/** What counts as someone being there. */
const ACTIVITY = ["pointermove", "pointerdown", "keydown", "wheel", "scroll"];

/** Runs `onChange` when nothing has happened for `wait` milliseconds, and when it does again. */
export function watchIdle(onChange: (idle: boolean) => void, wait = 60000) {
  let idle = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const set = (value: boolean) => {
    if (idle === value) return;
    idle = value;
    onChange(value);
  };
  const active = () => {
    set(false);
    clearTimeout(timer);
    timer = setTimeout(() => set(true), wait);
  };
  const options = { capture: true, passive: true };
  for (const type of ACTIVITY) addEventListener(type, active, options);
  active();
  return () => {
    clearTimeout(timer);
    for (const type of ACTIVITY) removeEventListener(type, active, options);
  };
}

/**
 * Know whether someone has stopped using the page. `idle` is the last that was seen; `onChange`
 * runs when it flips. Call `stop` to stop watching.
 */
export function useIdle(onChange?: (idle: boolean) => void, wait?: number) {
  let idle = false;
  const stop = watchIdle((next) => {
    idle = next;
    onChange?.(next);
  }, wait);
  return {
    get idle() {
      return idle;
    },
    stop,
  };
}
