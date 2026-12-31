"use client";

import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

export function PaginationEventDemo() {
  const [page, setPage] = useState(1);

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <Pagination page={page} onPageChange={setPage} pageCount={8} />
      <output className="text-sm text-muted-foreground" aria-live="polite">
        Page {page} of 8.
      </output>
    </div>
  );
}
