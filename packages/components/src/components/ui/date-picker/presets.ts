import "@ui-sdk/web/date-picker";
import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import { presetDates } from "./dates";

/** Put today's dates for this preset on its `ui-date-picker-preset`. */
const write = (button: HTMLElement, range: boolean) => {
  const [start, end] = presetDates(button.dataset.datePreset ?? "");
  // In a range picker a single day is a range that starts and ends on it.
  button
    .closest("ui-date-picker-preset")
    ?.setAttribute("value", range ? `${start},${end}` : start);
};

const wire = (list: HTMLElement, signal: AbortSignal) => {
  const picker = list.closest("ui-date-picker");
  const range = picker?.getAttribute("mode") === "range";
  const writeAll = () => {
    for (const button of list.querySelectorAll<HTMLElement>(
      "[data-date-preset]",
    ))
      write(button, range);
  };
  writeAll();
  // The day may have changed since the page loaded.
  picker?.addEventListener("openchange", writeAll, { signal });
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
