"use client";

import { useState } from "react";
import { useInterval } from "@/hooks/use-interval";

export function UseIntervalDemo() {
  const [seconds, setSeconds] = useState(0);
  useInterval(() => setSeconds((value) => value + 1));
  return <p className="text-sm">Here for {seconds} seconds.</p>;
}
