import { Pagination } from "@/components/ui/pagination";

export function PaginationItemsDemo() {
  return <Pagination total={240} pageSize={20} siblings={2} defaultPage={6} />;
}
