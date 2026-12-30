import {
  createChange,
  definePrimitive,
  elements,
  isRTL,
  type PrimitiveContext,
} from "@ui-sdk/core";
import {
  createParts,
  registerShortcut,
  wrappedButton,
  wrappedChild,
} from "@ui-sdk/web";
// A panel asks its drawer whether it is open as soon as it is there.
import "@ui-sdk/web/drawer";
import { useBreakpoint } from "@/hooks/ui/use-breakpoint";

/** How far a finger has to swipe to bring a pushed page back, in pixels. */
const SWIPE = 48;
/** How long the cookie is kept, in seconds: a week. */
const COOKIE_AGE = 60 * 60 * 24 * 7;

type SidebarOptions = {
  /** Whether it is open, when the page controls it. */
  open?: boolean;
  /** Whether it starts open. */
  defaultOpen?: boolean;
  /** The cookie that remembers whether it is open. */
  cookie?: string;
  /** Fired as `openchange`. Cancel it to keep the sidebar as it is. */
  onOpenChange?: (open: boolean) => void;
  /** Fired as `openmobilechange`, on a small screen. */
  onOpenMobileChange?: (open: boolean) => void;
};

type SidebarState = {
  /** Open on a wide screen. */
  open: boolean;
  /** Open on a small screen, where it starts closed. */
  openMobile: boolean;
  isMobile: boolean;
  /** On a small screen it pushes the page aside, and does not come over it. */
  pushes: boolean;
  /** Someone has opened or closed it, so it moves. Before that it only takes its place. */
  moves: boolean;
};

type DrawerChange = CustomEvent<{
  value: boolean;
  reason: string;
  event?: Event;
}>;

type Panel = { collapsible?: string; mobile?: string };

/** The page is moved aside, and waits until the sidebar closes. */
const isPushed = ({ isMobile, openMobile, pushes }: SidebarState) =>
  isMobile && openMobile && pushes;
/** A boolean attribute: present or not. */
const flag = (on: boolean) => (on ? "" : undefined);

function api(context: PrimitiveContext<SidebarOptions, SidebarState, string>) {
  const { store } = context;
  const change = createChange(context);
  const setOpen = (open: boolean, reason = "imperative", event?: Event) => {
    store.set({ moves: true });
    const { cookie } = context.options();
    if (change("open", open, { reason, event }) && cookie)
      // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is not in every browser.
      document.cookie = `${cookie}=${open}; path=/; max-age=${COOKIE_AGE}`;
  };
  const setOpenMobile = (
    openMobile: boolean,
    reason = "imperative",
    event?: Event,
  ) => {
    store.set({ moves: true });
    change("openMobile", openMobile, { reason, event });
  };
  return {
    /** "expanded" or "collapsed", on a wide screen. */
    state: () => (store.get().open ? "expanded" : "collapsed"),
    isOpen: () => store.get().open,
    isOpenMobile: () => store.get().openMobile,
    isMobile: () => store.get().isMobile,
    setOpen,
    setOpenMobile,
    /** Open or close it, whichever the screen is. */
    toggleSidebar(reason = "imperative", event?: Event) {
      const { isMobile, open, openMobile } = store.get();
      if (isMobile) setOpenMobile(!openMobile, reason, event);
      else setOpen(!open, reason, event);
    },
    /** Hand the focus over: a page that is pushed aside cannot hold it. */
    moveFocus() {
      const panel = elements(context, "container")[0]?.el;
      const focused = document.activeElement;
      if (isPushed(store.get())) {
        if (!panel?.contains(focused)) panel?.focus({ preventScroll: true });
      } else if (focused === document.body || panel?.contains(focused)) {
        elements(context, "trigger")
          // One in the sidebar went with it.
          .find(({ el }) => !el.closest("yp-sidebar-panel"))
          ?.el.focus({ preventScroll: true });
      }
    },
  };
}

/** The layout around a page and its sidebar. */
const sidebar = definePrimitive({
  name: "sidebar",
  options: {
    open: "boolean",
    defaultOpen: "boolean",
    cookie: "string",
    onOpenChange: "callback",
    onOpenMobileChange: "callback",
  },
  state: (options: SidebarOptions): SidebarState => ({
    open: options.open ?? options.defaultOpen ?? true,
    openMobile: false,
    isMobile: false,
    pushes: false,
    moves: false,
  }),
  sync: (options) => (options.open === undefined ? {} : { open: options.open }),
  api,
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        "data-slot": "sidebar-wrapper",
        "data-open-mobile": flag(state.isMobile && state.openMobile),
        "data-pushed": flag(isPushed(state)),
        "data-moves": flag(state.moves),
      }),
      on: {
        // The pushed page is inert, so a press on it lands here.
        click: (event, { api, el, store }) => {
          if (event.target === el && isPushed(store.get()))
            api.setOpenMobile(false, "outside-press", event);
        },
        keydown: (event, { api, store }) => {
          if (event.key !== "Escape" || event.defaultPrevented) return;
          if (!isPushed(store.get())) return;
          event.preventDefault();
          api.setOpenMobile(false, "escape-key", event);
        },
      },
      bind: (el, part) => {
        const { api, store } = part;
        const isSmall = (small: boolean) => {
          // Whoever listens hears that it closed.
          if (store.get().openMobile) api.setOpenMobile(false);
          store.set({ isMobile: small, openMobile: false });
        };
        const small = useBreakpoint("max-md", isSmall);
        isSmall(small.matches);

        const events = new AbortController();
        const listen = { passive: true, signal: events.signal };
        let start: Touch | undefined;
        el.addEventListener(
          "touchstart",
          (event) => {
            start = event.touches.length === 1 ? event.touches[0] : undefined;
          },
          listen,
        );
        el.addEventListener(
          "touchend",
          (event) => {
            const end = event.changedTouches[0];
            if (!(start && end && isPushed(store.get()))) return;
            const x = end.clientX - start.clientX;
            const y = end.clientY - start.clientY;
            const isLeft = !el.querySelector(
              '[data-mobile="push"][data-side="right"]',
            );
            const away = isLeft === isRTL(el) ? x : -x;
            if (away > SWIPE && away > 2 * Math.abs(y))
              api.setOpenMobile(false, "swipe", event);
          },
          listen,
        );

        const { shortcut } = el.dataset;
        const forget =
          shortcut &&
          registerShortcut(shortcut, () => api.toggleSidebar(), {
            // Two layouts with the same keys cannot both answer: the first one does.
            when: () =>
              document.querySelector(
                `yp-sidebar[data-shortcut="${CSS.escape(shortcut)}"]`,
              ) === el,
          });

        let wasPushed = false;
        let wasOpen = store.get().open;
        const stop = store.subscribe(() => {
          const { isMobile, open } = store.get();
          const leaves = wasOpen && !open && !isMobile;
          wasOpen = open;
          // What had the focus is about to be hidden.
          if (
            leaves &&
            el
              .querySelector('yp-sidebar-panel[collapsible="offcanvas"]')
              ?.contains(document.activeElement)
          )
            api.moveFocus();
          const pushed = isPushed(store.get());
          if (pushed === wasPushed) return;
          wasPushed = pushed;
          // Once every part shows the new state.
          queueMicrotask(() => api.moveFocus());
        });
        return () => {
          small.stop();
          events.abort();
          if (forget) forget();
          stop();
        };
      },
    }),
    panel: slot<Panel>({
      props: { collapsible: "string", mobile: "string" },
      attrs: (state, { props }) => {
        // On a small screen it is whole or not there.
        const isOpen = state.open || state.isMobile;
        return {
          "data-slot": "sidebar",
          "data-state": isOpen ? "expanded" : "collapsed",
          "data-collapsible": isOpen ? "" : props.collapsible,
        };
      },
      bind: (el, { api, props, store }) => {
        if (props.mobile === "push") store.set({ pushes: true });
        const drawer =
          el.querySelector<HTMLElementTagNameMap["ui-drawer"]>(
            ":scope > ui-drawer",
          );
        const sheet = drawer?.querySelector("ui-drawer-content");
        const container = el.querySelector(
          ':scope > [data-slot="sidebar-container"]',
        );
        const inner = el.querySelector('[data-slot="sidebar-inner"]');
        if (!(drawer && sheet && container && inner)) return;
        // There is one sidebar, which a small screen shows in a drawer.
        const place = () => {
          const { isMobile, openMobile } = store.get();
          const home = isMobile ? sheet : container;
          if (inner.parentElement !== home) home.append(inner);
          if (drawer.api.isOpen() === openMobile) return;
          if (openMobile) drawer.api.open();
          else drawer.api.close();
        };
        const follow = (event: DrawerChange) => {
          const { value, reason, event: cause } = event.detail;
          if (value === store.get().openMobile) return;
          api.setOpenMobile(value, reason, cause);
          // A listener refused it, so the drawer stays as well.
          if (value !== store.get().openMobile) event.preventDefault();
        };
        // Safari does not focus a pressed button, so the drawer has nowhere to give it back to.
        const closed = () => {
          const { isMobile, openMobile } = store.get();
          if (isMobile && !openMobile) api.moveFocus();
        };
        drawer.addEventListener("openchange", follow as EventListener);
        drawer.addEventListener("openchangecomplete", closed);
        place();
        const stop = store.subscribe(place);
        return () => {
          stop();
          drawer.removeEventListener("openchange", follow as EventListener);
          drawer.removeEventListener("openchangecomplete", closed);
        };
      },
    }),
    container: slot({}),
    inner: slot({}),
    trigger: slot({
      attrs: (state) => ({
        "aria-expanded": String(state.isMobile ? state.openMobile : state.open),
      }),
      press: ({ api }, event) => api.toggleSidebar("trigger-press", event),
    }),
    // The trigger does the same for the keyboard and screen readers.
    rail: slot({
      press: ({ api }, event) => api.toggleSidebar("trigger-press", event),
    }),
    inset: slot({
      attrs: (state) => ({ inert: flag(isPushed(state)) }),
    }),
    header: slot({}),
    content: slot({}),
    footer: slot({}),
    group: slot({}),
    "group-label": slot({}),
    "group-action": slot({}),
    "group-content": slot({}),
    menu: slot({}),
    "menu-item": slot({}),
    "menu-button": slot({}),
    "menu-action": slot({}),
    "menu-badge": slot({}),
    "menu-skeleton": slot({}),
    "menu-sub": slot({}),
    "menu-sub-item": slot({}),
    "menu-sub-button": slot({}),
  }),
});

createParts(sidebar, {
  root: {
    tag: "yp-sidebar",
    state: {
      open: {
        get: (api) => api.isOpen(),
        set: (api, open) => api.setOpen(!!open),
      },
    },
    api: [
      "state",
      "isOpen",
      "isOpenMobile",
      "isMobile",
      "setOpen",
      "setOpenMobile",
      "toggleSidebar",
    ],
  },
  panel: "yp-sidebar-panel",
  container: "yp-sidebar-container",
  inner: "yp-sidebar-inner",
  trigger: {
    tag: "yp-sidebar-trigger",
    target: wrappedButton,
    display: "contents",
  },
  rail: {
    tag: "yp-sidebar-rail",
    target: wrappedChild("button"),
    display: "contents",
  },
  inset: "yp-sidebar-inset",
  header: "yp-sidebar-header",
  content: "yp-sidebar-content",
  footer: "yp-sidebar-footer",
  group: "yp-sidebar-group",
  "group-label": "yp-sidebar-group-label",
  "group-action": {
    tag: "yp-sidebar-group-action",
    target: wrappedChild("button"),
    display: "contents",
  },
  "group-content": "yp-sidebar-group-content",
  menu: {
    tag: "yp-sidebar-menu",
    target: wrappedChild("ul"),
    display: "contents",
  },
  "menu-item": "yp-sidebar-menu-item",
  "menu-button": {
    tag: "yp-sidebar-menu-button",
    // It can have a tooltip around it.
    target: (el) => el.querySelector<HTMLElement>("a, button"),
    display: "contents",
  },
  "menu-action": {
    tag: "yp-sidebar-menu-action",
    target: wrappedChild("button"),
    display: "contents",
  },
  "menu-badge": "yp-sidebar-menu-badge",
  "menu-skeleton": "yp-sidebar-menu-skeleton",
  "menu-sub": {
    tag: "yp-sidebar-menu-sub",
    target: wrappedChild("ul"),
    display: "contents",
  },
  "menu-sub-item": "yp-sidebar-menu-sub-item",
  "menu-sub-button": {
    tag: "yp-sidebar-menu-sub-button",
    target: wrappedChild("a, button"),
    display: "contents",
  },
});
