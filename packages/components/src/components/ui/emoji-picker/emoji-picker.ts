import { definePrimitive, elements, type PrimitiveContext } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import type { Picker } from "emoji-picker-element";
import { dress } from "./look";

function api(context: PrimitiveContext<object, object, string>) {
  let picker: Picker | undefined;
  /** Put the picker in the page, which is done the first time it is seen. */
  const load = async () => {
    await import("emoji-picker-element");
    const root = elements(context, "root")[0]?.el;
    const template = root?.querySelector("template");
    if (picker || !(root && template)) return;
    const [made, close] = document.importNode(template.content, true).children;
    picker = made as Picker;
    const { i18n } = root.dataset;
    if (i18n) picker.i18n = JSON.parse(i18n);
    // One from before, when the element was moved or copied.
    root.querySelector(":scope > emoji-picker")?.remove();
    root.append(picker);
    if (picker.shadowRoot) dress(picker.shadowRoot, close);
  };
  return {
    load,
    /** Move the focus to the search field. */
    async focus() {
      await load();
      picker?.shadowRoot?.querySelector("input")?.focus();
    },
  };
}

/** The element, for a script that finds one in the page. */
export type EmojiPicker = HTMLElement & {
  api: Pick<ReturnType<typeof api>, "focus">;
};

/** The emoji-picker element of emoji-picker-element, in the look of the other components. */
const emojiPicker = definePrimitive({
  name: "emoji-picker",
  state: () => ({}),
  api,
  slots: (slot) => ({
    root: slot({
      bind: (el, { api }) => {
        const seen = new IntersectionObserver((entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          seen.disconnect();
          api.load();
        });
        seen.observe(el);
        return () => seen.disconnect();
      },
    }),
  }),
});

createParts(emojiPicker, {
  root: { tag: "yp-emoji-picker", api: ["focus"] },
});
