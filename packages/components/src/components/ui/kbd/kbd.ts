import { definePrimitive } from "@ui-sdk/core";
import { createParts, wrappedChild } from "@ui-sdk/web";
import { followKey } from "./keys";

type KbdOptions = {
  /** The key to light up for, by its cap ("⌘", "Esc") or its `KeyboardEvent.key`. */
  listen?: string;
};

/** A key cap. With `listen` it shows `data-pressed` while its key is held. */
const kbd = definePrimitive({
  name: "kbd",
  options: { listen: "string" },
  state: (_options: KbdOptions) => ({ pressed: false }),
  api: ({ options, store }) => ({
    /** Follows the key while the cap is on the page. Returns a stop. */
    listen() {
      const { listen: cap } = options();
      if (cap) return followKey(cap, (pressed) => store.set({ pressed }));
    },
  }),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ "data-pressed": state.pressed ? "" : undefined }),
      bind: (_el, { api }) => api.listen(),
    }),
  }),
});

createParts(kbd, {
  root: { tag: "yp-kbd", target: wrappedChild("kbd"), display: "contents" },
});

/** Several keys pressed together. */
const kbdGroup = definePrimitive({
  name: "kbd-group",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(kbdGroup, {
  root: {
    tag: "yp-kbd-group",
    target: wrappedChild("kbd"),
    display: "contents",
  },
});
