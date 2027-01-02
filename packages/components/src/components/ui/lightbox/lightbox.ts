import { createParts, wrappedButton } from "@ui-sdk/web";
import { useBreakpoint } from "@/hooks/ui/use-breakpoint";
import { own } from "./content";
import { type LightboxDialog, lightbox } from "./primitive";

/** The Dialog in the markup of a lightbox. */
const dialogOf = (root: HTMLElement): LightboxDialog => ({
  setOpen(open) {
    const dialog = own<HTMLElement & { open: boolean }>(
      root,
      '[data-part="dialog"]',
    );
    if (dialog) dialog.open = open;
  },
  setThumbnails(names) {
    const button = own<HTMLTemplateElement>(
      root,
      'template[data-part="item"]',
    )?.content.querySelector("button");
    if (!button) return;
    // Each button is wrapped in its part, which marks the current one and picks it on press.
    const items = names.map((name, i) => {
      const item = document.createElement("yp-lightbox-item-trigger");
      item.setAttribute("value", String(i));
      const thumb = button.cloneNode(true) as HTMLElement;
      thumb.setAttribute("aria-label", name);
      item.append(thumb);
      return item;
    });
    own(root, '[data-slot="lightbox-sidebar"]')?.replaceChildren(...items);
  },
});

/** A part that is the button inside it. */
const button = (tag: string) => ({
  tag,
  target: wrappedButton,
  display: "contents" as const,
});

createParts(lightbox, {
  root: {
    tag: "yp-lightbox",
    defaults: { loop: true, zoom: true, closeOnOutsidePress: true },
    api: ["close", "next", "previous", "goTo"],
    options: (el) => ({ dialog: dialogOf(el) }),
    render: (el, { api }) => {
      const small = useBreakpoint("max-md", api.setSmall);
      api.setSmall(small.matches);
      // Escape and Back ask the Dialog to close: hold that back and fly home first.
      const hold = (event: Event) => {
        const { value } = (event as CustomEvent<{ value: boolean }>).detail;
        if (event.target !== own(el, '[data-part="dialog"]') || value) return;
        event.preventDefault();
        void api.close(event);
      };
      // On the way down, as the event of the Dialog does not bubble.
      el.addEventListener("openchange", hold, true);
      return () => {
        small.stop();
        el.removeEventListener("openchange", hold, true);
      };
    },
  },
  trigger: button("yp-lightbox-trigger"),
  frame: "yp-lightbox-frame",
  count: "yp-lightbox-count",
  sidebar: "yp-lightbox-sidebar",
  "sidebar-backdrop": "yp-lightbox-sidebar-backdrop",
  "sidebar-trigger": button("yp-lightbox-sidebar-trigger"),
  "item-trigger": button("yp-lightbox-item-trigger"),
  toolbar: "yp-lightbox-toolbar",
  "fit-trigger": button("yp-lightbox-fit-trigger"),
  "zoom-in-trigger": button("yp-lightbox-zoom-in-trigger"),
  "zoom-out-trigger": button("yp-lightbox-zoom-out-trigger"),
  nav: "yp-lightbox-nav",
  "prev-trigger": button("yp-lightbox-prev-trigger"),
  "next-trigger": button("yp-lightbox-next-trigger"),
  "close-trigger": button("yp-lightbox-close-trigger"),
});
