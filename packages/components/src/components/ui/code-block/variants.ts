import { cn } from "@/lib/ui/utils";

/** The box around the code. */
export const codeBlockClass = cn(
  "group/code-block relative flex min-w-0 flex-col overflow-hidden rounded-xl border bg-muted text-foreground text-sm data-[size=sm]:text-xs data-[variant=destructive]:border-destructive/20 data-[variant=destructive]:bg-destructive/10 data-[variant=destructive]:text-destructive",
  // The frame shows the focus of the code inside it, whose scroll fade would eat a ring of its own.
  "has-[[data-slot=code-block-content]:focus-visible]:border-border-strong",
);

/** The row over the code. */
export const codeBlockHeaderClass = cn(
  "flex items-center gap-2 min-h-11 px-4 py-2.5 text-muted-foreground group-data-[size=sm]/code-block:min-h-10 group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:py-2",
  // Tabs are taller than a title, so they need less room under them.
  "has-data-[slot=tabs-list]:min-h-0 has-data-[slot=tabs-list]:pb-1",
);

/** A file name or a short label. */
export const codeBlockTitleClass =
  "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-foreground group-data-[variant=destructive]/code-block:text-destructive [&_svg:not([class*='size-'])]:size-4 group-data-[size=sm]/code-block:[&_svg:not([class*='size-'])]:size-3.5";

/** The buttons. In a header they sit at the end. Without one they float over the code, and show while the block is pointed at or has the focus. */
export const codeBlockActionsClass = cn(
  // The colour of the block, so a long line does not show through the button.
  "absolute end-3 top-3 z-10 flex items-center gap-1 rounded-lg bg-muted group-data-[variant=destructive]/code-block:bg-transparent group-data-[size=sm]/code-block:end-2 group-data-[size=sm]/code-block:top-2",
  // Quieter than the code, until pointed at or turned on.
  "[&_:is(a,button):not(:hover,:focus-visible,[aria-pressed=true])]:text-muted-foreground",
  "opacity-0 transition-opacity motion-reduce:transition-none group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100",
  "in-data-[slot=code-block-header]:static in-data-[slot=code-block-header]:-me-1.5 in-data-[slot=code-block-header]:ms-auto in-data-[slot=code-block-header]:bg-transparent in-data-[slot=code-block-header]:opacity-100",
);

/** The row under the code. */
export const codeBlockFooterClass =
  "flex items-center justify-center gap-2 px-4 pb-4 text-muted-foreground group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pb-3";

/** What a line says about itself. */
export type CodeBlockLineVariant =
  "default" | "highlighted" | "added" | "removed";

/** The scrolling code. Lines are the children of its `code`. */
export const codeBlockContentVariants = (opts: {
  lineNumbers?: boolean;
  collapsible?: boolean;
}) =>
  cn(
    "block overflow-auto outline-none scrollbar-thin",
    "[&_pre]:m-0 [&_pre]:w-max [&_pre]:min-w-full [&_pre]:overflow-visible! [&_pre]:bg-transparent! [&_pre]:py-4 [&_pre]:font-mono [&_pre]:text-[length:inherit] [&_pre]:leading-relaxed group-data-[size=sm]/code-block:[&_pre]:py-3",
    // A header or footer has room of its own.
    "group-has-data-[slot=code-block-header]/code-block:[&_pre]:pt-2! group-has-data-[slot=code-block-footer]/code-block:[&_pre]:pb-2!",
    "[&_code]:grid [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[0.9em] [&_span]:font-mono dark:[&_span]:text-(--shiki-dark)!",
    "[&_code>*]:relative [&_code>*]:min-h-[1lh] [&_code>*]:px-4 group-data-[size=sm]/code-block:[&_code>*]:px-3",
    // Keeps a long line clear of floating actions.
    "group-has-[>[data-slot=code-block-actions]]/code-block:[&_code>*]:pe-12",
    "[&_[data-variant=highlighted]]:bg-foreground/5",
    // The + and - say what a line is without relying on its colour.
    "[&_[data-variant=added]]:bg-emerald-500/12 [&_[data-variant=added]]:after:content-['+'] [&_[data-variant=removed]]:bg-destructive/12 [&_[data-variant=removed]]:after:content-['-'] [&_[data-variant=removed]]:after:text-destructive [&_code>*]:after:absolute [&_code>*]:after:start-1",
    // Room for the + and -, which numbers have already.
    !opts.lineNumbers &&
      "[&_code:has([data-variant=added],[data-variant=removed])>*]:ps-6",
    opts.lineNumbers &&
      "[&_pre]:[counter-reset:line_var(--code-line)] [&_code>*]:ps-13 [&_code>*]:[counter-increment:line] [&_code>*]:before:absolute [&_code>*]:before:start-4 [&_code>*]:before:min-w-6 [&_code>*]:before:select-none [&_code>*]:before:text-end [&_code>*]:before:text-muted-foreground [&_code>*]:before:content-[counter(line)]",
    // From the attribute, so a button can turn it on and off.
    "data-wrap:[&_pre]:w-full data-wrap:[&_pre]:whitespace-pre-wrap data-wrap:[&_code]:wrap-anywhere",
    "scroll-fade-xy",
    // Collapsed code fades at the bottom however little is hidden.
    opts.collapsible &&
      "max-h-64 overflow-x-auto overflow-y-hidden group-data-expanded/code-block:max-h-none group-data-expanded/code-block:overflow-y-auto [animation-range:0_1px,calc(100%-1px)_100%,0_6rem,calc(100%-6rem)_100%]! not-supports-[animation-timeline:scroll()]:not-group-data-expanded/code-block:[--scroll-fade-end:2.5rem]",
  );
