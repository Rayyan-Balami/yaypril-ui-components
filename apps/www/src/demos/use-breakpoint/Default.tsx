"use client";

import { Badge } from "@/components/ui/badge";
import { useBreakpoint } from "@/hooks/use-breakpoint";

export function UseBreakpointDemo() {
  const isPhone = useBreakpoint("max-md");
  const isTablet = useBreakpoint("md:max-lg");

  return (
    <p className="flex items-center gap-2 text-sm">
      This screen is as wide as a
      <Badge>{isPhone ? "phone" : isTablet ? "tablet" : "desktop"}</Badge>
    </p>
  );
}
