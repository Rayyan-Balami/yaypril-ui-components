import "@ui-sdk/web/date-picker";
import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import { useBreakpoint } from "@/hooks/ui/use-breakpoint";
import { showOnTrigger } from "@/lib/ui/utils";

type DatePickerRoot = HTMLElement & {
  value?: string | [string, string] | null;
  mode?: "single" | "range";
  locale?: string;
  months?: number;
};

const formatIso = (iso: string, locale: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Date(year, month - 1, day).toLocaleDateString(locale);
};

const labelForValue = (root: DatePickerRoot, value: unknown) => {
  const locale = root.locale || document.documentElement.lang || "en";
  if (value == null) return "";
  if (root.mode === "range" && Array.isArray(value)) {
    const [start, end] = value;
    if (!start && !end) return "";
    if (start && end) {
      return `${formatIso(start, locale)} - ${formatIso(end, locale)}`;
    }
    return start ? formatIso(start, locale) : formatIso(end, locale);
  }
  if (typeof value === "string") return formatIso(value, locale);
  return String(value);
};

const wire = (root: DatePickerRoot) => {
  const listeners = new AbortController();
  const { signal } = listeners;
  let stopBreakpoint: (() => void) | undefined;
  const cleanup = () => {
    listeners.abort();
    stopBreakpoint?.();
  };

  // A narrow screen has room for one month. The second grid is hidden with max-sm:hidden.
  const months = Number(root.getAttribute("months"));
  if (months > 1) {
    const compact = useBreakpoint("max-sm", () => fitMonths());
    const fitMonths = () => {
      root.months = compact.matches ? 1 : months;
    };
    stopBreakpoint = compact.stop;
    void customElements.whenDefined("ui-date-picker").then(fitMonths);
  }

  const button = root.querySelector<HTMLButtonElement>(
    "ui-date-picker-trigger button",
  );
  const label = button?.querySelector<HTMLElement>("[data-date-picker-label]");
  if (!button || !label) return cleanup;
  showOnTrigger(
    root,
    button,
    label,
    (value) => labelForValue(root, value),
    signal,
  );
  return cleanup;
};

/** Writes the value of the `ui-date-picker` it sits in on its trigger, and fits its months. */
const datePickerValue = definePrimitive({
  name: "date-picker-value",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({ bind: (el) => wire(el.parentElement as DatePickerRoot) }),
  }),
});

createParts(datePickerValue, { root: "yp-date-picker-value" });
