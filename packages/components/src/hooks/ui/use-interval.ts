/** Run `callback` every `wait` milliseconds, until `stop` is called. */
export function useInterval(callback: () => void, wait = 1000) {
  const timer = setInterval(callback, wait);
  return { stop: () => clearInterval(timer) };
}
