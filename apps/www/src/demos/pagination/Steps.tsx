import { Icon } from "@/components/ui/icon";
import {
  Pagination,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export function PaginationStepsDemo() {
  return (
    <Pagination pageCount={20} defaultPage={4} aria-label="Results">
      <PaginationList>
        <PaginationItem>
          <PaginationFirst>
            <Icon name="chevrons-left" />
            <span className="sr-only">First</span>
          </PaginationFirst>
        </PaginationItem>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
        <PaginationItem>
          <PaginationLast>
            <span className="sr-only">Last</span>
            <Icon name="chevrons-right" />
          </PaginationLast>
        </PaginationItem>
      </PaginationList>
    </Pagination>
  );
}
