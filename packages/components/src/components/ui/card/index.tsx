import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import {
  type CardSize,
  cardActionClass,
  cardClass,
  cardContentClass,
  cardDescriptionClass,
  cardFooterClass,
  cardHeaderClass,
  cardTitleClass,
} from "./variants";

/** A surface that groups related content. An image placed first or last reaches the edge. */
function Card({
  size = "default",
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Space inside and between the parts. Defaults to "default". */
  size?: CardSize;
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(cardClass, className)}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(cardHeaderClass, className)}
      {...props}
    />
  );
}

/** The title. It is not a heading on its own: put an `h2` or `h3` inside when the card starts a section. */
function CardTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(cardTitleClass, className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn(cardDescriptionClass, className)}
      {...props}
    />
  );
}

/** A button or menu in the header's end corner. */
function CardAction({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(cardActionClass, className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn(cardContentClass, className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(cardFooterClass, className)}
      {...props}
    />
  );
}

export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
};
