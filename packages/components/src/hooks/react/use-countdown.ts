import { useEffect, useMemo, useState } from "react";
import { createCountdown } from "@/hooks/ui/use-countdown";

/** Counts `seconds` down once `start` is called. */
export function useCountdown(seconds: number) {
  const [state, setState] = useState({ left: seconds, running: false });
  const countdown = useMemo(
    () =>
      createCountdown(seconds, (left, running) => setState({ left, running })),
    [seconds],
  );
  useEffect(() => {
    setState({ left: seconds, running: false });
    return countdown.stop;
  }, [countdown, seconds]);
  const { start, pause, reset } = countdown;
  return { ...state, start, pause, reset };
}
