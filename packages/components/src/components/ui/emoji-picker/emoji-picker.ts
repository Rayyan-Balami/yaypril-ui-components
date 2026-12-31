import {
  definePrimitive,
  elements,
  isRTL,
  type PrimitiveContext,
} from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import type { Picker } from "emoji-picker-element";

/** What the variables of `emoji-picker` cannot say: a search row like that of Combobox, where the skin tones take the place of the search. */
const look = `
  .pad-top, .indicator-wrapper { display: none }
  .search-row { padding: 0 0.375rem 0 0; border-bottom: 1px solid var(--border-color) }
  input.search { height: 2.25rem; padding: 0 0.75rem; outline: none }
  input.search::-webkit-search-cancel-button { display: none }
  .emoji, button.emoji { border-radius: calc(var(--radius) * 0.8) }
  .nav { padding: 0.375rem }
  .nav-button[aria-selected="true"] .nav-emoji { background: var(--button-active-background) }
  .category { padding: 0.5rem 0.75rem 0.25rem; font-weight: 500 }
  .emoji-menu { grid-template-columns: repeat(var(--num-columns), 1fr); padding-inline: 0.375rem }
  .emoji-menu .emoji { width: 100%; height: auto; aspect-ratio: 1 }
  .favorites { padding-block: 0.375rem; border-top: 1px solid var(--border-color) }
  .skintone-button-wrapper { display: grid; place-items: center }
  .skintone-button-wrapper > * { grid-area: 1 / 1 }
  .skintone-button-wrapper svg { z-index: 1; width: 1rem; height: 1rem; pointer-events: none }
  :host(:dir(rtl)) .skintone-button-wrapper svg { scale: -1 1 }
  #skintone-button[aria-expanded="true"] { font-size: 0 }
  #skintone-button[aria-expanded="false"] ~ svg { display: none }
  .skintone-list {
    inset-inline: 0 2.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 2.25rem;
    padding-inline: 0.375rem;
    border: 0;
    border-radius: 0;
    transform: none !important;
    transition: none;
  }
`;

/** Give the inside of a picker our look, and skin tones that lie in a row. `close` is the icon that closes them. */
function dress(root: ShadowRoot, close: Element) {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(look);
  root.adoptedStyleSheets = [sheet];
  // Named, so the classes on the picker can reach the list that scrolls.
  root.querySelector(".tabpanel")?.setAttribute("part", "list");

  const list = root.querySelector<HTMLElement>(".skintone-list");
  const button = root.querySelector<HTMLElement>("#skintone-button");
  if (!(list && button)) return;
  button.after(close);
  // A press moves the focus, which closes the list, and the click would open it again.
  button.addEventListener("mousedown", (event) => {
    if (root.activeElement === list) event.preventDefault();
  });
  button.addEventListener("click", () => {
    if (root.activeElement === list) button.focus();
  });
  // The picker moves through them with Up and Down only.
  list.setAttribute("aria-orientation", "horizontal");
  list.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const ahead = (event.key === "ArrowRight") !== isRTL(root.host);
    const key = ahead ? "ArrowDown" : "ArrowUp";
    list.dispatchEvent(new KeyboardEvent("keydown", { key }));
  });
}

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
