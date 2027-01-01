/** Runs when the connection comes or goes. Gives what stops it. */
export function watchOnline(onChange: () => void) {
  addEventListener("online", onChange);
  addEventListener("offline", onChange);
  return () => {
    removeEventListener("online", onChange);
    removeEventListener("offline", onChange);
  };
}

/**
 * Know whether the browser has a connection. `online` is always current; `onChange` runs when it
 * flips. Call `stop` to stop listening.
 */
export function useOnline(onChange?: (online: boolean) => void) {
  const stop = watchOnline(() => onChange?.(navigator.onLine));
  return {
    get online() {
      return navigator.onLine;
    },
    stop,
  };
}
