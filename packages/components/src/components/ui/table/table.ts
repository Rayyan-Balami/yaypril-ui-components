import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** A table that scrolls sideways when it is wider than its place. */
const table = definePrimitive({
  name: "table",
  state: () => ({ scrolls: false }),
  api: () => ({}),
  slots: (slot) => ({
    // Only a table that overflows takes focus, so the arrow keys can scroll it.
    root: slot({
      attrs: (state) => ({
        "data-slot": "table-scroller",
        tabindex: state.scrolls ? "0" : undefined,
        role: state.scrolls ? "region" : undefined,
        "aria-label": state.scrolls ? "Scrollable table" : undefined,
      }),
      bind: (el, part) => {
        const watch = new ResizeObserver(() =>
          part.store.set({ scrolls: el.scrollWidth > el.clientWidth + 1 }),
        );
        watch.observe(el);
        if (el.firstElementChild) watch.observe(el.firstElementChild);
        return () => watch.disconnect();
      },
    }),
  }),
});

createParts(table, { root: "yp-table" });
