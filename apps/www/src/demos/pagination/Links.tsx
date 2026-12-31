"use client";

import { Pagination } from "@/components/ui/pagination";

export function PaginationLinksDemo() {
  return (
    <Pagination
      page={2}
      pageCount={5}
      getHref={(page) => `?page=${page}#links`}
    />
  );
}
