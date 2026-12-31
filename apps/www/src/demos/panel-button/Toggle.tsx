"use client";

import { useState } from "react";
import { PanelButton } from "@/components/ui/panel-button";

export function PanelButtonToggleDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex w-56 flex-col gap-3">
      <PanelButton
        variant="outline"
        aria-label="Filters"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      />
      <div className="flex min-h-24 gap-3">
        <aside
          hidden={!open}
          aria-label="Filters"
          className="w-28 rounded-md border bg-muted p-3 text-sm"
        >
          Filters
        </aside>
        <p className="flex-1 text-sm text-muted-foreground">12 results.</p>
      </div>
    </div>
  );
}
