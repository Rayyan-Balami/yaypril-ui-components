import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import {
  type EmptyMediaVariant,
  emptyClass,
  emptyContentClass,
  emptyDescriptionClass,
  emptyHeaderClass,
  emptyMediaClass,
  emptyTitleClass,
} from "./variants";

/** What a list or a page shows when there is nothing in it yet. */
function Empty({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="empty" className={cn(emptyClass, className)} {...props} />
  );
}

function EmptyHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn(emptyHeaderClass, className)}
      {...props}
    />
  );
}

/** The title. It is not a heading on its own: put one inside when the page needs it. */
function EmptyTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn(emptyTitleClass, className)}
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn(emptyDescriptionClass, className)}
      {...props}
    />
  );
}

/** The next step, such as a button. */
function EmptyContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(emptyContentClass, className)}
      {...props}
    />
  );
}

/** An icon, an avatar or a picture above the title. */
function EmptyMedia({
  variant = "default",
  className,
  ...props
}: ComponentProps<"div"> & {
  /** "icon" puts it in a tile. Defaults to "default", which leaves it as it is. */
  variant?: EmptyMediaVariant;
}) {
  return (
    <div
      data-slot="empty-media"
      data-variant={variant}
      className={cn(emptyMediaClass[variant], className)}
      {...props}
    />
  );
}

export {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
};
