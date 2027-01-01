import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import {
  parseStorage,
  readStorage,
  watchStorage,
  writeStorage,
} from "@/hooks/ui/use-local-storage";

/**
 * State that is kept in the browser between visits, as JSON, and is the same in every tab and every
 * component that uses the key. It is the default on the server and while the page hydrates.
 */
export function useLocalStorage<T>(key: string, defaultValue: T) {
  // A default written in place, such as [], is a new one with every render.
  const [fallback] = useState(defaultValue);
  const subscribe = useCallback(
    (onChange: () => void) => watchStorage(key, onChange),
    [key],
  );
  const text = useSyncExternalStore(
    subscribe,
    () => readStorage(key),
    () => null,
  );
  const value = useMemo(() => parseStorage(text, fallback), [text, fallback]);

  /** Saves a value, or what a function makes of the one there is. */
  const setValue = useCallback(
    (next: T | ((value: T) => T)) =>
      writeStorage(
        key,
        next instanceof Function
          ? next(parseStorage(readStorage(key), fallback))
          : next,
      ),
    [key, fallback],
  );
  /** Forgets what was saved, so the default is back. */
  const reset = useCallback(() => writeStorage(key, undefined), [key]);
  return [value, setValue, reset] as const;
}
