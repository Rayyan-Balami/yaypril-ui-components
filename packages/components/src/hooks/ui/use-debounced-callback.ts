/** Runs `callback` once it has not been called for `wait` milliseconds, with what it was last called with. */
export function debounce<Args extends unknown[]>(
  callback: (...args: Args) => void,
  wait: number,
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const cancel = () => clearTimeout(timer);
  const run = (...args: Args) => {
    cancel();
    timer = setTimeout(() => callback(...args), wait);
  };
  return Object.assign(run, { cancel });
}

/**
 * A function that waits until it has not been called for `wait` milliseconds, and then runs
 * `callback` once, with what it was last called with. `cancel` drops a call that still waits.
 */
export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  wait = 300,
) {
  return debounce(callback, wait);
}
