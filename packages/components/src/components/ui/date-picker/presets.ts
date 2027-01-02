import "@ui-sdk/web/combobox";
import "@ui-sdk/web/date-picker";
import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import { presetDates } from "./dates";

type Picker = HTMLElement & { value?: string | [string, string] | null };

const wire = (list: HTMLElement, signal: AbortSignal) => {
  const picker = list.closest<Picker>("ui-date-picker");
  const combobox = list.querySelector("ui-combobox");
  const range = picker?.getAttribute("mode") === "range";
  const buttons = [
    ...list.querySelectorAll<HTMLElement>("[data-date-preset]"),
  ].map((button) => ({
    button,
    id: button.dataset.datePreset ?? "",
    preset: button.closest("ui-date-picker-preset"),
  }));
  /** The combobox says which option the value is. */
  const show = (value = picker?.value) => {
    const text = [value ?? []].flat().join();
    const chosen = buttons.find(
      ({ preset }) => preset?.getAttribute("value") === text,
    );
    if (combobox) combobox.value = chosen?.id ?? null;
  };
  /** Puts today's dates on every option. */
  const write = () => {
    for (const { id, preset } of buttons) {
      const [start, end] = presetDates(id);
      // In a range picker a single day is a range that starts and ends on it.
      preset?.setAttribute("value", range ? `${start},${end}` : start);
    }
    show();
  };
  write();
  // The day may have changed since the page loaded.
  picker?.addEventListener("openchange", write, { signal });
  picker?.addEventListener(
    "valuechange",
    (event) => show((event as CustomEvent<Picker>).detail.value ?? null),
    { signal },
  );
  combobox?.addEventListener(
    "valuechange",
    ({ detail }) => {
      buttons.find(({ id }) => id === detail.value)?.button.click();
    },
    { signal },
  );
};

/** Dates offered as one press beside the calendar. */
const datePickerPresets = definePrimitive({
  name: "date-picker-presets",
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

createParts(datePickerPresets, { root: "yp-date-picker-presets" });
