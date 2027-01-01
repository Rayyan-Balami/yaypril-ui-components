/** The icon of each type. */
export const toastIcons = {
  default: { name: "bell", class: "text-muted-foreground" },
  info: { name: "info", class: "text-muted-foreground" },
  success: { name: "check", class: "text-foreground" },
  warning: { name: "warning", class: "text-foreground" },
  error: { name: "warning", class: "text-destructive" },
  loading: {
    name: "spinner",
    class: "animate-spin text-muted-foreground motion-reduce:animate-none",
  },
} as const;
