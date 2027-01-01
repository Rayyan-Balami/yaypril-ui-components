"use client";

import { useEffect, useState } from "react";
import { usePageVisibility } from "@/hooks/use-page-visibility";

export function UsePageVisibilityDemo() {
  const visible = usePageVisibility();
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (!visible) setLeft((times) => times + 1);
  }, [visible]);
  return <p className="text-sm">You left this tab {left} times.</p>;
}
