"use client";

import { Badge } from "@/components/ui/badge";
import { useInView } from "@/hooks/use-in-view";

export function UseInViewDemo() {
  const [summit, isReached] = useInView<HTMLParagraphElement>({ threshold: 1 });

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3">
      <Badge variant={isReached ? "default" : "outline"}>
        {isReached ? "You are at the top" : "Keep scrolling"}
      </Badge>
      <section
        aria-label="The climb"
        className="h-40 w-full overflow-y-auto rounded-xl border bg-card p-4 text-center text-sm scrollbar-thin"
      >
        <p className="pb-64 text-muted-foreground">Base camp, 2,860 m</p>
        <p ref={summit} className="py-4 font-medium">
          Summit, 5,364 m
        </p>
      </section>
    </div>
  );
}
