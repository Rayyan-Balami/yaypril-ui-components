import {
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarImage as AvatarImagePrimitive,
  Avatar as AvatarPrimitive,
} from "@ui-sdk/react/avatar";
import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import { type AvatarSize, avatarClass, avatarSizeClass } from "./variants";

/** A person's picture in a circle, with initials until it has loaded. */
function Avatar({
  size = "default",
  className,
  ...props
}: ComponentProps<typeof AvatarPrimitive> & {
  className?: string;
  /** Diameter of the circle. Defaults to "default", which is 32 pixels. */
  size?: AvatarSize;
}) {
  return (
    <AvatarPrimitive
      {...props}
      data-size={size}
      className={cn(avatarClass, avatarSizeClass[size], className)}
    />
  );
}

/** The picture. `alt` is the person's name, or "" when the name is written next to it. */
function AvatarImage({
  className,
  ...props
}: ComponentProps<typeof AvatarImagePrimitive> & {
  className?: string;
  alt: string;
}) {
  return (
    <AvatarImagePrimitive
      {...props}
      className={cn(
        "aspect-square size-full rounded-full object-cover",
        className,
      )}
    />
  );
}

/** Initials or an `Icon`, while there is no picture. `delay` waits, so a fast picture does not flash them. */
function AvatarFallback({
  className,
  ...props
}: ComponentProps<typeof AvatarFallbackPrimitive> & { className?: string }) {
  return (
    <AvatarFallbackPrimitive
      {...props}
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted font-medium text-muted-foreground",
        "text-sm group-data-[size=sm]/avatar:text-xs group-data-[size=xs]/avatar:text-[0.625rem]",
        className,
      )}
    />
  );
}

/** A mark on the corner, such as a status. */
function AvatarBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute end-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background select-none",
        "group-data-[size=xs]/avatar:size-1.5 group-data-[size=xs]/avatar:[&_svg]:hidden",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&_svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&_svg:not([class*='size-'])]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&_svg:not([class*='size-'])]:size-2",
        className,
      )}
      {...props}
    />
  );
}

/** Avatars that overlap. */
function AvatarGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className,
      )}
      {...props}
    />
  );
}

/** How many more there are, at the end of a group. */
function AvatarGroupCount({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background",
        avatarSizeClass.default,
        "group-has-[[data-size=xs]]/avatar-group:size-5 group-has-[[data-size=xs]]/avatar-group:text-[0.625rem]",
        "group-has-[[data-size=sm]]/avatar-group:size-6 group-has-[[data-size=sm]]/avatar-group:text-xs",
        "group-has-[[data-size=lg]]/avatar-group:size-10 group-has-[[data-size=lg]]/avatar-group:text-base",
        className,
      )}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
};
