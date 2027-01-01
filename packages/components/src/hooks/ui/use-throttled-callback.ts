/** Runs `callback` at once, then at most every `wait` milliseconds, ending with the last call. */
export function throttle<Args extends unknown[]>(
  callback: (...args: Args) => void,
  wait: number,
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let next: Args | undefined;
  const run = (...args: Args) => {
    if (timer !== undefined) {
      next = args;
      return;
    }
    callback(...args);
    timer = setTimeout(() => {
      timer = undefined;
      const last = next;
      next = undefined;
      if (last) run(...last);
    }, wait);
  };
  const cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    next = undefined;
  };
  return Object.assign(run, { cancel });
}

/**
 * A function that runs `callback` at once, then at most every `wait` milliseconds, however often it
 * is called. `cancel` drops a call that still waits.
 */
export function useThrottledCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  wait = 300,
) {
  return throttle(callback, wait);
}
