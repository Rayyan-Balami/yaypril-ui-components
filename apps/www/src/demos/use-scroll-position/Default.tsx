"use client";

import { useScrollPosition } from "@/hooks/use-scroll-position";

export function UseScrollPositionDemo() {
  const { y } = useScrollPosition();
  return <p className="text-sm">Scrolled {Math.round(y)} pixels.</p>;
}
