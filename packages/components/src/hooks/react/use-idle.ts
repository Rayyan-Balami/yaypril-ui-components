import { useEffect, useState } from "react";
import { watchIdle } from "@/hooks/ui/use-idle";

/** Whether nothing has happened for `wait` milliseconds. Defaults to a minute. */
export function useIdle(wait?: number) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    setIdle(false);
    return watchIdle(setIdle, wait);
  }, [wait]);
  return idle;
}
