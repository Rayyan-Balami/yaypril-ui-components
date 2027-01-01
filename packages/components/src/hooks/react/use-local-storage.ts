import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  parseStorage,
  readStorage,
  type StorageArea,
  watchStorage,
  writeStorage,
} from "@/hooks/ui/use-local-storage";

/** State kept in one of the browser's two stores. */
export function useStorage<T>(area: StorageArea, key: string, defaultValue: T) {
  // A default written in place, such as [], is a new one with every render.
  // biome-ignore lint/correctness/useExhaustiveDependencies: so only another key takes another one
  const fallback = useMemo(() => defaultValue, [key]);
  const subscribe = useCallback(
    (onChange: () => void) => watchStorage(key, onChange),
    [key],
  );
  const text = useSyncExternalStore(
    subscribe,
    () => readStorage(key, area),
    () => null,
  );
  const value = useMemo(() => parseStorage(text, fallback), [text, fallback]);

  /** Saves a value, or what a function makes of the one there is. */
  const setValue = useCallback(
    (next: T | ((value: T) => T)) =>
      writeStorage(
        key,
        next instanceof Function
          ? next(parseStorage(readStorage(key, area), fallback))
          : next,
        area,
      ),
    [area, key, fallback],
  );
  /** Forgets what was saved, so the default is back. */
  const reset = useCallback(
    () => writeStorage(key, undefined, area),
    [area, key],
  );
  return [value, setValue, reset] as const;
}

/**
 * State that is kept in the browser between visits, as JSON, and is the same in every tab and every
 * component that uses the key. It is the default on the server and while the page hydrates.
 */
export function useLocalStorage<T>(key: string, defaultValue: T) {
  return useStorage("localStorage", key, defaultValue);
}
