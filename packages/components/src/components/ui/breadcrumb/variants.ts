/** The row of steps. */
export const breadcrumbListClass =
  "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word sm:gap-2.5 text-muted-foreground";

/** One step. */
export const breadcrumbItemClass = "inline-flex items-center gap-1.5";

/** A page above. */
export const breadcrumbLinkClass =
  "rounded-sm border border-transparent text-muted-foreground no-underline outline-none transition-colors hover:text-foreground focus-visible:border-border-strong";

/** The current page. */
export const breadcrumbPageClass = "block text-foreground";

/** What is between two steps. */
export const breadcrumbSeparatorClass =
  "block select-none opacity-60 [&_svg:not([class*='size-'])]:size-3.5";

/** The dots for the pages left out. */
export const breadcrumbEllipsisClass =
  "flex size-5 items-center justify-center [&_svg:not([class*='size-'])]:size-4";
