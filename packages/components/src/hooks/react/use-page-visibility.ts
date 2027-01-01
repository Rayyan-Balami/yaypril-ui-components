import { useSyncExternalStore } from "react";
import { watchVisibility } from "@/hooks/ui/use-page-visibility";

/** Whether the page can be seen, or is in a background tab. It is true on the server. */
export function usePageVisibility() {
  return useSyncExternalStore(
    watchVisibility,
    () => !document.hidden,
    () => true,
  );
}
