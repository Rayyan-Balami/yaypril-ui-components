"use client";

import {
  PaginationEllipsis as PaginationEllipsisPrimitive,
  PaginationFirst as PaginationFirstPrimitive,
  PaginationItem,
  PaginationLast as PaginationLastPrimitive,
  PaginationLink as PaginationLinkPrimitive,
  PaginationList as PaginationListPrimitive,
  PaginationNext as PaginationNextPrimitive,
  PaginationPrevious as PaginationPreviousPrimitive,
  Pagination as PaginationPrimitive,
} from "@ui-sdk/react/pagination";
import type { ComponentProps, ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import {
  paginationClass,
  paginationEllipsisClass,
  paginationLinkClass,
  paginationListClass,
  paginationStepClass,
} from "./variants";

/** Moves between pages. Without children it shows Previous, the pages and Next. With `getHref` they are links. */
function Pagination({
  className,
  children,
  ...props
}: ComponentProps<typeof PaginationPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <PaginationPrimitive
      aria-label="Pagination"
      {...props}
      className={cn(paginationClass, className)}
    >
      {children ?? (
        <PaginationList>
          {({ items }) => (
            <>
              <PaginationItem>
                <PaginationPrevious />
              </PaginationItem>
              {items.map((item) => (
                <PaginationItem key={item}>
                  {typeof item === "number" ? (
                    <PaginationLink page={item} />
                  ) : (
                    <PaginationEllipsis />
                  )}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext />
              </PaginationItem>
            </>
          )}
        </PaginationList>
      )}
    </PaginationPrimitive>
  );
}

/** The row of pages. A function as its child gets `items`: page numbers, and a string for each gap. */
function PaginationList({
  className,
  ...props
}: ComponentProps<typeof PaginationListPrimitive> & { className?: string }) {
  return (
    <PaginationListPrimitive
      {...props}
      className={cn(paginationListClass, className)}
    />
  );
}

/** One page. It shows its number unless you pass children. */
function PaginationLink({
  className,
  ...props
}: ComponentProps<typeof PaginationLinkPrimitive> & { className?: string }) {
  return (
    <PaginationLinkPrimitive
      {...props}
      className={cn(
        buttonVariants({ variant: "ghost" }),
        paginationLinkClass,
        className,
      )}
    />
  );
}

/** Goes one page back. Pass children for words of your own. */
function PaginationPrevious({
  className,
  children,
  ...props
}: ComponentProps<typeof PaginationPreviousPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <PaginationPreviousPrimitive
      {...props}
      className={cn(
        buttonVariants({ variant: "ghost" }),
        paginationStepClass,
        className,
      )}
    >
      {children ?? (
        <>
          <Icon name="chevron-left" className="rtl:-scale-x-100" />
          <span>Previous</span>
        </>
      )}
    </PaginationPreviousPrimitive>
  );
}

/** Goes one page on. Pass children for words of your own. */
function PaginationNext({
  className,
  children,
  ...props
}: ComponentProps<typeof PaginationNextPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <PaginationNextPrimitive
      {...props}
      className={cn(
        buttonVariants({ variant: "ghost" }),
        paginationStepClass,
        className,
      )}
    >
      {children ?? (
        <>
          <span>Next</span>
          <Icon name="chevron-right" className="rtl:-scale-x-100" />
        </>
      )}
    </PaginationNextPrimitive>
  );
}

/** Goes to the first page. Pass children for words of your own. */
function PaginationFirst({
  className,
  children,
  ...props
}: ComponentProps<typeof PaginationFirstPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <PaginationFirstPrimitive
      {...props}
      className={cn(
        buttonVariants({ variant: "ghost" }),
        paginationStepClass,
        className,
      )}
    >
      {children ?? (
        <>
          <Icon name="chevrons-left" className="rtl:-scale-x-100" />
          <span>First</span>
        </>
      )}
    </PaginationFirstPrimitive>
  );
}

/** Goes to the last page. Pass children for words of your own. */
function PaginationLast({
  className,
  children,
  ...props
}: ComponentProps<typeof PaginationLastPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <PaginationLastPrimitive
      {...props}
      className={cn(
        buttonVariants({ variant: "ghost" }),
        paginationStepClass,
        className,
      )}
    >
      {children ?? (
        <>
          <span>Last</span>
          <Icon name="chevrons-right" className="rtl:-scale-x-100" />
        </>
      )}
    </PaginationLastPrimitive>
  );
}

/** A gap between two pages that do not follow each other. */
function PaginationEllipsis({
  className,
  children,
  ...props
}: ComponentProps<typeof PaginationEllipsisPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <PaginationEllipsisPrimitive
      {...props}
      className={cn(paginationEllipsisClass, className)}
    >
      {children ?? <Icon name="dots-three" />}
    </PaginationEllipsisPrimitive>
  );
}

export {
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
};
