import { storedValue } from "./use-local-storage";

/**
 * A value kept as long as the tab is open, as JSON. `value` is always current; `onChange` runs
 * when it changes. Call `stop` to stop listening.
 */
export function useSessionStorage<T>(
  key: string,
  defaultValue: T,
  onChange?: (value: NoInfer<T>) => void,
) {
  return storedValue("sessionStorage", key, defaultValue, onChange);
}
