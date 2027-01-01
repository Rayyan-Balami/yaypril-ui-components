import { useEffect, useRef } from "react";

/** Runs the latest `callback` every `wait` milliseconds. With `null` it pauses. */
export function useInterval(callback: () => void, wait: number | null = 1000) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });
  useEffect(() => {
    if (wait === null) return;
    const timer = setInterval(() => latest.current(), wait);
    return () => clearInterval(timer);
  }, [wait]);
}
