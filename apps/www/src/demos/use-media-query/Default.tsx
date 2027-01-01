"use client";

import { Badge } from "@/components/ui/badge";
import { useMediaQuery } from "@/hooks/use-media-query";

function Answer({ query, children }: { query: string; children: string }) {
  const matches = useMediaQuery(query);
  return (
    <li className="flex items-center justify-between gap-4">
      {children}
      <Badge variant={matches ? "default" : "outline"}>
        {matches ? "Yes" : "No"}
      </Badge>
    </li>
  );
}

export function UseMediaQueryDemo() {
  return (
    <ul className="flex w-full max-w-xs flex-col gap-3 text-sm">
      <Answer query="(prefers-color-scheme: dark)">Prefers dark</Answer>
      <Answer query="(prefers-reduced-motion: reduce)">
        Wants less motion
      </Answer>
      <Answer query="(pointer: coarse)">Uses a finger</Answer>
    </ul>
  );
}
