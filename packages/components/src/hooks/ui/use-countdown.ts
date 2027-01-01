/** Counts whole seconds down by the clock, so a slow background tab does not make it late. */
export function createCountdown(
  seconds: number,
  onChange: (left: number, running: boolean) => void,
) {
  let milliseconds = seconds * 1000;
  let end = 0;
  let left = seconds;
  let timer: ReturnType<typeof setInterval> | undefined;
  const halt = () => {
    clearInterval(timer);
    timer = undefined;
  };
  const tick = () => {
    milliseconds = Math.max(0, end - Date.now());
    const next = Math.ceil(milliseconds / 1000);
    if (next === left) return;
    left = next;
    if (!left) halt();
    onChange(left, timer !== undefined);
  };
  return {
    get left() {
      return left;
    },
    get running() {
      return timer !== undefined;
    },
    start() {
      if (timer !== undefined || !left) return;
      end = Date.now() + milliseconds;
      timer = setInterval(tick, 100);
      onChange(left, true);
    },
    pause() {
      if (timer === undefined) return;
      tick();
      halt();
      onChange(left, false);
    },
    reset() {
      halt();
      milliseconds = seconds * 1000;
      left = seconds;
      onChange(left, false);
    },
    stop: halt,
  };
}

/**
 * Count seconds down, as for "send the code again". `left` and `running` are always current;
 * `onChange` runs when they change. Call `stop` when what shows it is gone.
 */
export function useCountdown(
  seconds: number,
  onChange?: (left: number, running: boolean) => void,
) {
  return createCountdown(seconds, (left, running) => onChange?.(left, running));
}
