import "@ui-sdk/web/date-picker";
import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import { useBreakpoint } from "@/hooks/ui/use-breakpoint";
import { showOnTrigger } from "@/lib/ui/utils";
import { dateText } from "./dates";

type DatePickerRoot = HTMLElement & {
  value?: string | [string, string] | null;
  locale?: string;
  months?: number;
};

const wire = (root: DatePickerRoot, signal: AbortSignal) => {
  // A narrow screen has room for one month.
  const months = Number(root.getAttribute("months"));
  if (months > 1) {
    const fit = (narrow: boolean) => {
      root.months = narrow ? 1 : months;
    };
    const narrow = useBreakpoint("max-sm", fit);
    signal.addEventListener("abort", narrow.stop);
    void customElements
      .whenDefined("ui-date-picker")
      .then(() => fit(narrow.matches));
  }

  const button = root.querySelector<HTMLButtonElement>(
    "ui-date-picker-trigger button",
  );
  const label = button?.querySelector<HTMLElement>("[data-date-picker-label]");
  if (!button || !label) return;
  showOnTrigger(
    root,
    button,
    label,
    (value) =>
      dateText(
        value as DatePickerRoot["value"],
        root.locale || document.documentElement.lang || "en",
      ),
    signal,
  );
};

/** Writes the value of the `ui-date-picker` it sits in on its trigger, and fits its months. */
const datePickerValue = definePrimitive({
  name: "date-picker-value",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      bind: (el) => {
        const listeners = new AbortController();
        wire(el.parentElement as DatePickerRoot, listeners.signal);
        return () => listeners.abort();
      },
    }),
  }),
});

createParts(datePickerValue, { root: "yp-date-picker-value" });
