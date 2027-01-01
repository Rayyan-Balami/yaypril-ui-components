"use client";

import { Button } from "@/components/ui/button";
import { setTheme, ThemeToggle } from "@/components/ui/theme-toggle";

export function ThemeToggleScriptDemo() {
  return (
    <div className="flex items-center gap-2">
      <ThemeToggle aria-label="Theme, set by script too" />
      <Button variant="outline" onClick={() => setTheme("light")}>
        Use light
      </Button>
      <Button variant="outline" onClick={() => setTheme("dark")}>
        Use dark
      </Button>
      <Button variant="outline" onClick={() => setTheme("system")}>
        Use system
      </Button>
    </div>
  );
}
