import {
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarImage as AvatarImagePrimitive,
  Avatar as AvatarPrimitive,
} from "@ui-sdk/react/avatar";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { spinnerTurnClass } from "@/components/ui/spinner/variants";
import { cn } from "@/lib/ui/utils";
import {
  type AvatarSize,
  avatarBadgeClass,
  avatarClass,
  avatarFallbackClass,
  avatarGroupClass,
  avatarGroupCountClass,
  avatarImageClass,
  avatarSizeClass,
  avatarSpinnerClass,
} from "./variants";

/** A person's picture in a circle, with initials until it has loaded. */
function Avatar({
  size = "default",
  pending = false,
  className,
  children,
  ...props
}: ComponentProps<typeof AvatarPrimitive> & {
  className?: string;
  children?: ReactNode;
  /** Diameter of the circle. Defaults to "default", which is 32 pixels. */
  size?: AvatarSize;
  /** Covers it with a spinner, while a new picture uploads. */
  pending?: boolean;
}) {
  return (
    <AvatarPrimitive
      {...props}
      data-size={size}
      data-pending={pending ? "" : undefined}
      className={cn(avatarClass, avatarSizeClass[size], className)}
    >
      {children}
      <span className={avatarSpinnerClass}>
        <Icon name="spinner" className={spinnerTurnClass} />
      </span>
    </AvatarPrimitive>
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
      className={cn(avatarImageClass, className)}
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
      className={cn(avatarFallbackClass, className)}
    />
  );
}

/** A mark on the corner, such as a status. */
function AvatarBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(avatarBadgeClass, className)}
      {...props}
    />
  );
}

/** Avatars that overlap. */
function AvatarGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(avatarGroupClass, className)}
      {...props}
    />
  );
}

/** How many more there are, at the end of a group. */
function AvatarGroupCount({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(avatarGroupCountClass, className)}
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
