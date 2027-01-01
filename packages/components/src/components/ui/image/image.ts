import { definePrimitive, type Store } from "@ui-sdk/core";
import { createParts, wrappedChild } from "@ui-sdk/web";

type State = { loadingStatus: "loading" | "loaded" | "error" };

/** What has become of it so far. A cached image may have loaded, or failed, before this script ran. */
function read(el: EventTarget | null, store: Store<State>) {
  const { complete, naturalWidth } = el as HTMLImageElement;
  const settled = naturalWidth > 0 ? "loaded" : "error";
  store.set({ loadingStatus: complete ? settled : "loading" });
}

/** An `<img>` that fades in once it has loaded. A broken one never shows: there is no broken-image icon. */
const image = definePrimitive({
  name: "image",
  state: (): State => ({ loadingStatus: "loading" }),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ "data-loading-status": state.loadingStatus }),
      // These also run when src changes later, so a broken new image is hidden.
      on: {
        load: (event, { store }) => read(event.target, store),
        error: (event, { store }) => read(event.target, store),
      },
      bind: (el, part) => read(el, part.store),
    }),
  }),
});

createParts(image, {
  root: {
    tag: "yp-image",
    target: wrappedChild('[data-slot="image"]'),
    display: "contents",
  },
});
