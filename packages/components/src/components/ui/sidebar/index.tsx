"use client";

import { isRTL } from "@ui-sdk/core";
import {
  mergeProps,
  type RenderProp,
  renderElement,
} from "@ui-sdk/react/primitive";
import { useShortcut } from "@ui-sdk/react/shortcuts";
import {
  type ComponentProps,
  createContext,
  type TouchEvent,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Drawer,
  DrawerBackdrop,
  DrawerContent,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { PanelButton } from "@/components/ui/panel-button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useBreakpoint } from "@/hooks/react/use-breakpoint";
import { cn } from "@/lib/ui/utils";
import {
  type SidebarMenuButtonSize,
  type SidebarVariant,
  sidebarContainerClass,
  sidebarDrawerVariants,
  sidebarGroupActionClass,
  sidebarGroupLabelClass,
  sidebarInnerClass,
  sidebarInsetClass,
  sidebarMenuActionVariants,
  sidebarMenuBadgeClass,
  sidebarMenuButtonVariants,
  sidebarMenuSubButtonClass,
  sidebarPanelClass,
  sidebarRailClass,
} from "./variants";

/** How far a finger has to swipe to bring a pushed page back, in pixels. */
const SWIPE = 48;
/** How long the cookie is kept, in seconds: a week. */
const COOKIE_AGE = 60 * 60 * 24 * 7;

type SidebarContextValue = {
  /** "expanded" or "collapsed", on a wide screen. */
  state: "expanded" | "collapsed";
  /** Open on a wide screen. */
  open: boolean;
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  /** Open on a small screen, where it starts closed. */
  openMobile: boolean;
  setOpenMobile: (open: boolean | ((open: boolean) => boolean)) => void;
  /** The screen is small. */
  isMobile: boolean;
  /** Open or close it, whichever the screen is. */
  toggleSidebar: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);
/** The page is pushed aside by the sidebar on a small screen. */
const PushedContext = createContext({
  pushed: false,
  setPushes: (_: boolean) => {},
});

/** The state of the sidebar, and what opens and closes it, for any component in its provider. */
function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context)
    throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}

/** Goes around the whole page: the sidebar and what is beside it. */
function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  cookie,
  shortcut = "mod+b",
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Open at first, on a wide screen. Defaults to true. On a small one it starts closed. */
  defaultOpen?: boolean;
  /** Whether it is open on a wide screen. Set it to control the sidebar. */
  open?: boolean;
  /** Runs when it opens or closes on a wide screen. */
  onOpenChange?: (open: boolean) => void;
  /** Remember whether it is open in a cookie of this name, for a week. Read it on the server for `defaultOpen`. */
  cookie?: string;
  /** Keys that open and close it, or false for none. Defaults to "mod+b". */
  shortcut?: string | false;
}) {
  const isMobile = useBreakpoint("max-md");
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const [openMobile, setOpenMobileState] = useState(false);
  const [pushes, setPushes] = useState(false);
  // Someone has opened or closed it, so it moves. Before that it only takes its place.
  const [moves, setMoves] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const open = openProp ?? ownOpen;
  const pushed = isMobile && openMobile && pushes;

  const setOpen = useCallback<SidebarContextValue["setOpen"]>(
    (next) => {
      const value = typeof next === "function" ? next(open) : next;
      setMoves(true);
      setOwnOpen(value);
      onOpenChange?.(value);
      if (cookie)
        // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is not in every browser.
        document.cookie = `${cookie}=${value}; path=/; max-age=${COOKIE_AGE}`;
    },
    [open, onOpenChange, cookie],
  );
  const setOpenMobile = useCallback<SidebarContextValue["setOpenMobile"]>(
    (next) => {
      setMoves(true);
      setOpenMobileState(next);
    },
    [],
  );
  const toggleSidebar = useCallback(() => {
    if (isMobile) setOpenMobile((value) => !value);
    else setOpen((value) => !value);
  }, [isMobile, setOpen, setOpenMobile]);

  useShortcut(shortcut || null, toggleSidebar);

  // A screen that changes size starts with it closed.
  useEffect(() => {
    if (!isMobile) setOpenMobileState(false);
  }, [isMobile]);

  // A page that is pushed aside cannot hold the focus, so the sidebar takes it and gives it back.
  useEffect(() => {
    if (!pushed) return;
    const layout = root.current;
    const before = document.activeElement as HTMLElement | null;
    const panel = layout?.querySelector<HTMLElement>(
      '[data-slot="sidebar-container"]',
    );
    panel?.focus({ preventScroll: true });
    return () => {
      const focused = document.activeElement;
      if (focused === document.body || panel?.contains(focused))
        // The page is there again once this change has been drawn.
        queueMicrotask(() => before?.focus({ preventScroll: true }));
    };
  }, [pushed]);

  const swipe = (event: TouchEvent) => {
    const end = event.changedTouches[0];
    if (!(start.current && end && root.current)) return;
    const x = end.clientX - start.current.x;
    const y = end.clientY - start.current.y;
    const isLeft = !root.current.querySelector(
      '[data-mobile="push"][data-side="right"]',
    );
    const away = isLeft === isRTL(root.current) ? x : -x;
    if (away > SWIPE && away > 2 * Math.abs(y)) setOpenMobile(false);
  };

  const context = useMemo<SidebarContextValue>(
    () => ({
      state: open ? "expanded" : "collapsed",
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      toggleSidebar,
    }),
    [open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar],
  );
  const push = useMemo(() => ({ pushed, setPushes }), [pushed]);
  // The pushed page cannot be used, so a press on it lands here.
  const back = pushed && {
    onClick: (event: { target: unknown; currentTarget: unknown }) => {
      if (event.target === event.currentTarget) setOpenMobile(false);
    },
    onKeyDown: (event: { key: string; defaultPrevented: boolean }) => {
      if (event.key === "Escape" && !event.defaultPrevented)
        setOpenMobile(false);
    },
    onTouchStart: (event: TouchEvent) => {
      const touch = event.touches.length === 1 ? event.touches[0] : undefined;
      start.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd: swipe,
  };

  return (
    <SidebarContext.Provider value={context}>
      <PushedContext.Provider value={push}>
        <div
          ref={root}
          data-slot="sidebar-wrapper"
          data-open-mobile={(isMobile && openMobile) || undefined}
          data-pushed={pushed || undefined}
          data-moves={moves || undefined}
          className={cn(
            "group/sidebar-wrapper relative flex min-h-svh w-full overflow-x-clip bg-background has-data-[variant=inset]:bg-sidebar",
            "[--sidebar-width:16rem] [--sidebar-width-icon:3rem] [--sidebar-width-mobile:min(18rem,85vw)]",
            className,
          )}
          {...mergeProps(back || {}, props)}
        />
      </PushedContext.Provider>
    </SidebarContext.Provider>
  );
}

/** The sidebar. On a small screen it comes over the page in a drawer, or pushes the page aside. */
function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  mobile = "drawer",
  "aria-label": ariaLabel = "Sidebar",
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  /** The side of the page it is on. Put a right one after the page. Right to left, both are mirrored. Defaults to "left". */
  side?: "left" | "right";
  /** "sidebar" (default) sits against the edge, "floating" is a card with a gap around it, on a small screen too, and "inset" makes a card of the page. */
  variant?: SidebarVariant;
  /** Closed, it is gone with "offcanvas" (default), or leaves its icons with "icon". "none" never closes. */
  collapsible?: "offcanvas" | "icon" | "none";
  /** On a small screen it comes over the page as a "drawer" (default), or is part of it and pushes it aside with "push". */
  mobile?: "drawer" | "push";
}) {
  const { open, isMobile, openMobile, setOpenMobile } = useSidebar();
  const { setPushes } = useContext(PushedContext);
  const pushes = mobile === "push" && collapsible !== "none";
  useEffect(() => {
    if (!pushes) return;
    setPushes(true);
    return () => setPushes(false);
  }, [pushes, setPushes]);

  if (collapsible === "none")
    return (
      // biome-ignore lint/a11y/useSemanticElements: it is a group of links, not of fields.
      <div
        data-slot="sidebar"
        data-variant={variant}
        data-side={side}
        role="group"
        aria-label={ariaLabel}
        className={cn(
          "sticky top-0 flex h-svh max-h-full w-(--sidebar-width) shrink-0 flex-col self-start bg-sidebar text-sidebar-foreground",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );

  // On a small screen it is whole or not there.
  const isOpen = open || isMobile;
  const inner = (
    <div
      data-slot="sidebar-inner"
      data-sidebar="sidebar"
      className={sidebarInnerClass}
    >
      {children}
    </div>
  );
  return (
    <div
      data-slot="sidebar"
      data-variant={variant}
      data-side={side}
      data-mobile={mobile}
      data-state={isOpen ? "expanded" : "collapsed"}
      data-collapsible={isOpen ? "" : collapsible}
      className={sidebarPanelClass}
    >
      {isMobile && mobile === "drawer" ? (
        <Drawer
          side={side === "left" ? "start" : "end"}
          open={openMobile}
          onOpenChange={setOpenMobile}
        >
          <DrawerBackdrop />
          <DrawerContent
            variant={variant === "floating" ? "floating" : "default"}
            className={sidebarDrawerVariants({ variant })}
          >
            <DrawerTitle className="sr-only">{ariaLabel}</DrawerTitle>
            {inner}
          </DrawerContent>
        </Drawer>
      ) : (
        // biome-ignore lint/a11y/useSemanticElements: it is a group of links, not of fields.
        <div
          data-slot="sidebar-container"
          tabIndex={-1}
          role="group"
          aria-label={ariaLabel}
          className={cn(sidebarContainerClass, className)}
          {...props}
        >
          {inner}
        </div>
      )}
    </div>
  );
}

/** The button that opens and closes the sidebar. */
function SidebarTrigger({
  side = "left",
  variant = "ghost",
  size = "icon-xs",
  onClick,
  children,
  ...props
}: ComponentProps<typeof PanelButton>) {
  const { isMobile, open, openMobile, toggleSidebar } = useSidebar();
  return (
    <PanelButton
      aria-label="Toggle sidebar"
      {...props}
      data-sidebar="trigger"
      variant={variant}
      size={size}
      aria-expanded={isMobile ? openMobile : open}
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented) toggleSidebar();
        return result;
      }}
    >
      {children ?? <Icon name={`panel-${side}`} className="rtl:-scale-x-100" />}
    </PanelButton>
  );
}

/** The edge of the sidebar, to press with a mouse. The trigger does the same for the keyboard and screen readers. */
function SidebarRail({ className, ...props }: ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      data-slot="sidebar-rail"
      data-sidebar="rail"
      type="button"
      tabIndex={-1}
      aria-label="Toggle sidebar"
      title="Toggle sidebar"
      className={cn(sidebarRailClass, className)}
      {...mergeProps({ onClick: toggleSidebar }, props)}
    />
  );
}

/** The page beside the sidebar. */
function SidebarInset({ className, ...props }: ComponentProps<"main">) {
  const { pushed } = useContext(PushedContext);
  return (
    <main
      data-slot="sidebar-inset"
      inert={pushed}
      className={cn(sidebarInsetClass, className)}
      {...props}
    />
  );
}

/** A small field, to search the sidebar for example. */
function SidebarInput({
  size = "sm",
  className,
  ...props
}: ComponentProps<typeof Input>) {
  return (
    <Input
      {...props}
      data-sidebar="input"
      size={size}
      className={cn("w-full bg-background", className)}
    />
  );
}

/** A line between two parts of the sidebar. */
function SidebarSeparator({
  className,
  ...props
}: ComponentProps<typeof Separator> & { className?: string }) {
  return (
    <Separator
      {...props}
      data-sidebar="separator"
      className={cn("mx-2 w-auto shrink-0 bg-sidebar-border", className)}
    />
  );
}

/** Stays at the top while the content scrolls. */
function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

/** The part that scrolls. */
function SidebarContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-x-hidden overflow-y-auto overscroll-contain scroll-fade-y scrollbar-thin group-data-[collapsible=icon]:[scrollbar-width:none]",
        className,
      )}
      {...props}
    />
  );
}

/** Stays at the bottom while the content scrolls. */
function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

/** A part of the sidebar, with a name of its own. */
function SidebarGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
}

/** The name of a group. */
function SidebarGroupLabel({
  render,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Another element to be, such as `<a href="/home" />`. */
  render?: RenderProp;
}) {
  return renderElement(
    "div",
    mergeProps(
      {
        "data-slot": "sidebar-group-label",
        "data-sidebar": "group-label",
        className: cn(sidebarGroupLabelClass, className),
      },
      props,
    ),
    render,
  );
}

/** The button beside the name of a group. */
function SidebarGroupAction({
  render,
  className,
  ...props
}: ComponentProps<"button"> & {
  /** Another element to be, such as `<a href="/home" />`. */
  render?: RenderProp;
}) {
  return renderElement(
    "button",
    mergeProps(
      {
        "data-slot": "sidebar-group-action",
        "data-sidebar": "group-action",
        type: render ? undefined : "button",
        className: cn(sidebarGroupActionClass, className),
      },
      props,
    ),
    render,
  );
}

/** What is in a group. */
function SidebarGroupContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("block w-full text-sm", className)}
      {...props}
    />
  );
}

/** A list of rows. */
function SidebarMenu({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("flex w-full min-w-0 list-none flex-col gap-1", className)}
      {...props}
    />
  );
}

/** One row, with what is beside its button. */
function SidebarMenuItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative block", className)}
      {...props}
    />
  );
}

/** The button or link of a row. For a link, pass an `<a>` to `render`. */
function SidebarMenuButton({
  render,
  isActive = false,
  tooltip,
  variant = "default",
  size = "default",
  className,
  ...props
}: ComponentProps<"button"> & {
  /** Another element to be, such as `<a href="/home" />`. */
  render?: RenderProp;
  /** Marks the row of the page being shown. */
  isActive?: boolean;
  /** Text shown beside the icon while the sidebar is collapsed to its icons, or the props of its TooltipContent. */
  tooltip?: string | ComponentProps<typeof TooltipContent>;
  /** "outline" draws a line around it. Defaults to "default". */
  variant?: "default" | "outline";
  /** Height and text size. Defaults to "default". */
  size?: SidebarMenuButtonSize;
}) {
  const { isMobile, open } = useSidebar();
  const button = renderElement(
    "button",
    mergeProps(
      {
        "data-slot": "sidebar-menu-button",
        "data-sidebar": "menu-button",
        "data-variant": variant,
        "data-size": size,
        "data-active": isActive || undefined,
        "aria-current": isActive ? "page" : undefined,
        type: render ? undefined : "button",
        className: cn(sidebarMenuButtonVariants({ variant, size }), className),
      },
      props,
    ),
    tooltip ? <TooltipTrigger render={render} /> : render,
  );
  if (!tooltip) return button;
  return (
    <Tooltip type="description" disabled={open || isMobile}>
      {button}
      <TooltipContent
        side="right"
        {...(typeof tooltip === "string" ? { children: tooltip } : tooltip)}
      />
    </Tooltip>
  );
}

/** The button at the end of a row. */
function SidebarMenuAction({
  render,
  className,
  showOnHover = false,
  ...props
}: ComponentProps<"button"> & {
  /** Another element to be, such as `<a href="/home" />`. */
  render?: RenderProp;
  /** Hide it until the row is pointed at or reached with the keyboard. A touch screen always shows it. */
  showOnHover?: boolean;
}) {
  return renderElement(
    "button",
    mergeProps(
      {
        "data-slot": "sidebar-menu-action",
        "data-sidebar": "menu-action",
        type: render ? undefined : "button",
        className: cn(sidebarMenuActionVariants({ showOnHover }), className),
      },
      props,
    ),
    render,
  );
}

/** A count at the end of a row. */
function SidebarMenuBadge({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(sidebarMenuBadgeClass, className)}
      {...props}
    />
  );
}

/** A row that is still loading. */
function SidebarMenuSkeleton({
  showIcon = false,
  width = "70%",
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Show the place of an icon too. */
  showIcon?: boolean;
  /** How wide the text is, such as "60%". Defaults to "70%". */
  width?: string;
}) {
  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && <Skeleton className="size-4 shrink-0 bg-sidebar-accent" />}
      <Skeleton
        className="h-4 flex-1 bg-sidebar-accent"
        style={{ maxWidth: width }}
      />
    </div>
  );
}

/** A list of rows inside a row. */
function SidebarMenuSub({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 translate-x-px rtl:-translate-x-px list-none flex-col gap-1 border-s border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
}

/** One row of a list inside a row. */
function SidebarMenuSubItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("relative block", className)}
      {...props}
    />
  );
}

/** The link or button of a row inside a row. For a button, pass a `<button>` to `render`. */
function SidebarMenuSubButton({
  render,
  className,
  isActive = false,
  size = "default",
  ...props
}: ComponentProps<"a"> & {
  /** Another element to be, such as `<a href="/home" />`. */
  render?: RenderProp;
  /** Marks the row of the page being shown. */
  isActive?: boolean;
  /** Text size. Defaults to "default". */
  size?: "sm" | "default";
}) {
  return renderElement(
    "a",
    mergeProps(
      {
        "data-slot": "sidebar-menu-sub-button",
        "data-sidebar": "menu-sub-button",
        "data-size": size,
        "data-active": isActive || undefined,
        "aria-current": isActive ? "page" : undefined,
        className: cn(sidebarMenuSubButtonClass, className),
      },
      props,
    ),
    render,
  );
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
