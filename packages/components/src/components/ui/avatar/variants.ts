import { cn } from "@/lib/ui/utils";

/** Diameter, text size and icon size of an avatar. */
export type AvatarSize = "xs" | "sm" | "default" | "lg";

/** The circle, by size. The fallback inherits the text and icon sizes. */
export const avatarSizeClass: Record<AvatarSize, string> = {
  xs: "size-5 text-[0.625rem] [&_svg:not([class*='size-'])]:size-3",
  sm: "size-6 text-xs [&_svg:not([class*='size-'])]:size-3.5",
  default: "size-8 text-sm [&_svg:not([class*='size-'])]:size-4",
  lg: "size-10 text-sm [&_svg:not([class*='size-'])]:size-5",
};

/**
 * The circle every avatar shares. The image and fallback clip themselves to the
 * circle so a badge can sit on the corner.
 */
export const avatarClass =
  "group/avatar relative isolate inline-flex shrink-0 select-none items-center justify-center overflow-visible rounded-full border border-border bg-accent align-middle font-medium text-muted-foreground";

/** Classes for AvatarBadge. */
export const avatarBadgeClass =
  "absolute end-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background select-none group-data-[size=xs]/avatar:size-1.5 group-data-[size=xs]/avatar:[&_svg]:hidden group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&_svg]:hidden group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&_svg:not([class*='size-'])]:size-2 group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&_svg:not([class*='size-'])]:size-2";

/** Classes for AvatarFallback. */
export const avatarFallbackClass =
  "flex size-full items-center justify-center rounded-full bg-muted font-medium text-muted-foreground";

/** Classes for AvatarGroup. */
export const avatarGroupClass =
  "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background";

/** Classes for AvatarImage. It fades in once it has loaded, as Image does. A broken one never shows. */
export const avatarImageClass =
  "aspect-square size-full rounded-full object-cover opacity-0 transition-opacity duration-300 data-[loading-status=loaded]:opacity-100 noscript:opacity-100 motion-reduce:transition-none [[data-pending]>&]:opacity-0!";

/** The spinner that covers a pending avatar. */
export const avatarSpinnerClass =
  "absolute inset-0 hidden items-center justify-center rounded-full bg-muted text-muted-foreground [[data-pending]>&]:flex";

/** Classes for AvatarGroupCount, which takes the size of the avatars beside it. */
export const avatarGroupCountClass = cn(
  "relative flex shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground ring-2 ring-background",
  avatarSizeClass.default,
  "group-has-[[data-size=xs]]/avatar-group:size-5 group-has-[[data-size=xs]]/avatar-group:text-[0.625rem]",
  "group-has-[[data-size=sm]]/avatar-group:size-6 group-has-[[data-size=sm]]/avatar-group:text-xs",
  "group-has-[[data-size=lg]]/avatar-group:size-10",
);
