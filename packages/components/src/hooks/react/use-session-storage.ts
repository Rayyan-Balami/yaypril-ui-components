import { useStorage } from "@/hooks/react/use-local-storage";

/**
 * State that is kept as long as the tab is open, as JSON, and is the same in every component that
 * uses the key. It is the default on the server and while the page hydrates.
 */
export function useSessionStorage<T>(key: string, defaultValue: T) {
  return useStorage("sessionStorage", key, defaultValue);
}
