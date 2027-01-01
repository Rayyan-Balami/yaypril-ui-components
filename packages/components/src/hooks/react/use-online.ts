import { useSyncExternalStore } from "react";
import { watchOnline } from "@/hooks/ui/use-online";

/** Whether the browser has a connection. It is true on the server and while the page hydrates. */
export function useOnline() {
  return useSyncExternalStore(
    watchOnline,
    () => navigator.onLine,
    () => true,
  );
}
