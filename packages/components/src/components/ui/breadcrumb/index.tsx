import {
  mergeProps,
  type RenderProp,
  renderElement,
} from "@ui-sdk/react/primitive";
import type { ComponentProps } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import {
  breadcrumbEllipsisClass,
  breadcrumbItemClass,
  breadcrumbLinkClass,
  breadcrumbListClass,
  breadcrumbPageClass,
  breadcrumbSeparatorClass,
} from "./variants";

/** The trail of pages above the current one. */
function Breadcrumb(props: ComponentProps<"nav">) {
  return <nav data-slot="breadcrumb" aria-label="Breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(breadcrumbListClass, className)}
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn(breadcrumbItemClass, className)}
      {...props}
    />
  );
}

/** A page above. For the link of a router, pass it to `render`. */
function BreadcrumbLink({
  className,
  render,
  ...props
}: ComponentProps<"a"> & {
  /** What to draw in place of the `<a>`, such as the link of a router. */
  render?: RenderProp;
}) {
  return renderElement(
    "a",
    mergeProps(
      {
        "data-slot": "breadcrumb-link",
        className: cn(breadcrumbLinkClass, className),
      },
      props,
    ),
    render,
  );
}

/** The current page. */
function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn(breadcrumbPageClass, className)}
      {...props}
    />
  );
}

/** An arrow, unless you pass children. Screen readers skip it. */
function BreadcrumbSeparator({
  className,
  children,
  ...props
}: ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn(breadcrumbSeparatorClass, className)}
      {...props}
    >
      {children ?? <Icon name="chevron-right" className="rtl:-scale-x-100" />}
    </li>
  );
}

/** Stands for the pages left out of a long trail. */
function BreadcrumbEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      className={cn(breadcrumbEllipsisClass, className)}
      {...props}
    >
      <Icon name="dots-three" />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
