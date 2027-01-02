import "@ui-sdk/web/calendar";
import "@ui-sdk/web/combobox";
import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

const wire = (root: HTMLElement, signal: AbortSignal) => {
  const select = root.querySelector("select");
  const combobox = root.querySelector("ui-combobox");
  const list = root.querySelector("ui-combobox-list");
  const item = root
    .querySelector<HTMLTemplateElement>(":scope > template")
    ?.content.querySelector("ui-combobox-item");
  if (!(select && combobox && list && item)) return;

  let drawn = "";
  const show = () => {
    if (select.innerHTML !== drawn) {
      drawn = select.innerHTML;
      for (const old of list.querySelectorAll("ui-combobox-item")) old.remove();
      list.append(
        ...[...select.options].map(({ value, text, disabled }) => {
          const made = item.cloneNode(true) as typeof item;
          made.setAttribute("value", value);
          made.toggleAttribute("disabled", disabled);
          const label = made.querySelector("ui-combobox-item-text");
          if (label) label.textContent = text;
          return made;
        }),
      );
    }
    combobox.toggleAttribute("disabled", select.disabled);
    combobox.value = select.value;
  };
  const changes = new MutationObserver(show);
  changes.observe(select, { attributes: true, childList: true });
  signal.addEventListener("abort", () => changes.disconnect());
  show();

  combobox.addEventListener(
    "valuechange",
    ({ detail }) => {
      if (!detail.value || detail.value === select.value) return;
      select.value = String(detail.value);
      select.dispatchEvent(new Event("change", { bubbles: true }));
    },
    { signal },
  );
};

/** Shows the options the SDK writes in a `<select>` as a Combobox. */
const calendarSelect = definePrimitive({
  name: "calendar-select",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      bind: (el) => {
        const listeners = new AbortController();
        wire(el, listeners.signal);
        return () => listeners.abort();
      },
    }),
  }),
});

createParts(calendarSelect, { root: "yp-calendar-select" });
