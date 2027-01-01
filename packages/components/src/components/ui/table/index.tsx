"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/ui/utils";
import {
  tableBodyClass,
  tableCaptionClass,
  tableCellClass,
  tableClass,
  tableFooterClass,
  tableHeadClass,
  tableHeaderClass,
  tableRowClass,
  tableScrollerClass,
} from "./variants";

/** Only a table that overflows takes focus, so the arrow keys can scroll it. */
const scrollerProps = {
  tabIndex: 0,
  role: "region",
  "aria-label": "Scrollable table",
};

/** A table that scrolls sideways when it is wider than its place. */
function Table({ className, ...props }: ComponentProps<"table">) {
  const scroller = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    const watch = new ResizeObserver(() =>
      setScrolls(element.scrollWidth > element.clientWidth + 1),
    );
    watch.observe(element);
    if (element.firstElementChild) watch.observe(element.firstElementChild);
    return () => watch.disconnect();
  }, []);

  return (
    <div
      ref={scroller}
      data-slot="table-scroller"
      className={tableScrollerClass}
      {...(scrolls && scrollerProps)}
    >
      <table
        data-slot="table"
        className={cn(tableClass, className)}
        {...props}
      />
    </div>
  );
}

/** The rows with the headings. */
function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(tableHeaderClass, className)}
      {...props}
    />
  );
}

/** The rows of data. */
function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(tableBodyClass, className)}
      {...props}
    />
  );
}

/** The rows at the end, such as a total. */
function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(tableFooterClass, className)}
      {...props}
    />
  );
}

/** A row. Give it `data-selected` to mark it. */
function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(tableRowClass, className)}
      {...props}
    />
  );
}

/** A column heading. */
function TableHead({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(tableHeadClass, className)}
      {...props}
    />
  );
}

/** A cell. */
function TableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(tableCellClass, className)}
      {...props}
    />
  );
}

/** Names the table. */
function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(tableCaptionClass, className)}
      {...props}
    />
  );
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
};
