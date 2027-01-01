/** Which of the browser's two stores: one stays, the other goes with the tab. */
export type StorageArea = "localStorage" | "sessionStorage";

/** The text saved under a key, or null. A browser can refuse storage, which is the same as nothing saved. */
export function readStorage(key: string, area: StorageArea = "localStorage") {
  try {
    return window[area].getItem(key);
  } catch {
    return null;
  }
}

/** What saved text stands for, or `fallback` when there is none, or something else wrote it. */
export function parseStorage<T>(text: string | null, fallback: T): T {
  if (text === null) return fallback;
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

/** Save a value under a key, or forget it with undefined. */
export function writeStorage(
  key: string,
  value: unknown,
  area: StorageArea = "localStorage",
) {
  try {
    if (value === undefined) window[area].removeItem(key);
    else window[area].setItem(key, JSON.stringify(value));
  } catch {
    // Refused, or full: the value stays as it was.
    return;
  }
  // The browser tells the other tabs. This one has to be told too.
  dispatchEvent(new StorageEvent("storage", { key }));
}

/** Runs when what is under a key changes, in this tab or another. Gives what stops it. */
export function watchStorage(key: string, onChange: () => void) {
  const listener = (event: StorageEvent) => {
    // Without a key, everything was cleared.
    if (event.key === key || event.key === null) onChange();
  };
  addEventListener("storage", listener);
  return () => removeEventListener("storage", listener);
}

/** A value saved in one of the stores. `value` is always current. */
export function storedValue<T>(
  area: StorageArea,
  key: string,
  defaultValue: T,
  onChange?: (value: NoInfer<T>) => void,
) {
  const read = () => parseStorage(readStorage(key, area), defaultValue);
  const stop = watchStorage(key, () => onChange?.(read()));
  return {
    get value() {
      return read();
    },
    /** Saves a value, or what a function makes of the one there is. */
    set: (next: T | ((value: T) => T)) =>
      writeStorage(key, next instanceof Function ? next(read()) : next, area),
    /** Forgets what was saved, so the default is back. */
    reset: () => writeStorage(key, undefined, area),
    stop,
  };
}

/**
 * A value kept in the browser between visits, as JSON. `value` is always current; `onChange` runs
 * when it changes, here or in another tab. Call `stop` to stop listening.
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  onChange?: (value: NoInfer<T>) => void,
) {
  return storedValue("localStorage", key, defaultValue, onChange);
}
