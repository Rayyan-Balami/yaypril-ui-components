/** The row or column of controls. Groups inside it stay apart. */
export const buttonGroupClass =
  "inline-flex w-fit items-stretch data-[orientation=vertical]:flex-col has-[>[data-slot=button-group]]:gap-2";

/** A line between buttons that have no border of their own. It turns with the group. */
export const buttonGroupSeparatorClass =
  "block z-1 w-px self-stretch bg-background [[data-slot=button-group][data-orientation=vertical]>&]:h-px [[data-slot=button-group][data-orientation=vertical]>&]:w-full";

/** Fixed text joined to the controls. */
export const buttonGroupTextClass =
  "inline-flex items-center gap-2 rounded-lg border border-input bg-muted px-4 text-sm font-medium [&_svg:not([class*='size-'])]:size-4";
