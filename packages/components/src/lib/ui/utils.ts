import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge class names, letting later Tailwind classes win over earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Unique, stable-enough id for a component instance rendered on the server. */
export function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Runs `after` now and whenever code sets `element[property]`, which fires no event.
 * Returns what undoes it.
 */
export function onPropertySet(
  element: HTMLElement,
  property: string,
  after: () => void,
) {
  let stopped = false;
  let undo = () => {};
  void customElements.whenDefined(element.localName).then(() => {
    if (stopped) return;
    const own = Object.getOwnPropertyDescriptor(element, property);
    let owner = element;
    let found: PropertyDescriptor | undefined;
    while (!found && owner) {
      found = Object.getOwnPropertyDescriptor(owner, property);
      owner = Object.getPrototypeOf(owner);
    }
    if (!found?.set) return;
    const { get, set } = found;
    Object.defineProperty(element, property, {
      configurable: true,
      get: () => get?.call(element),
      set: (value: unknown) => {
        set.call(element, value);
        after();
      },
    });
    undo = () => {
      if (own) Object.defineProperty(element, property, own);
      else delete (element as unknown as Record<string, unknown>)[property];
    };
    after();
  });
  return () => {
    stopped = true;
    undo();
  };
}

/**
 * Keeps the text of a popup's trigger on the value of its root, or on the placeholder it was
 * written with while there is none. A trigger with a name of its own keeps it, followed by the
 * value it would otherwise hide.
 */
export function showOnTrigger(
  root: HTMLElement & { value?: unknown },
  button: HTMLButtonElement,
  label: HTMLElement,
  textOf: (value: unknown) => string,
  signal: AbortSignal,
) {
  // Kept on the elements: after a reconnect they already show a value.
  label.dataset.emptyText ??= label.textContent?.trim() ?? "";
  button.dataset.ownName ??= button.getAttribute("aria-label") ?? "";
  const { emptyText } = label.dataset;
  const { ownName } = button.dataset;
  const paint = (value: unknown = root.value) => {
    const text = textOf(value);
    label.textContent = text || emptyText;
    label.toggleAttribute("data-placeholder", !text);
    if (ownName)
      button.setAttribute("aria-label", text ? `${ownName}: ${text}` : ownName);
  };
  paint();
  root.addEventListener(
    "valuechange",
    (event) => paint((event as CustomEvent<{ value: unknown }>).detail.value),
    { signal },
  );
  signal.addEventListener(
    "abort",
    onPropertySet(root, "value", () => paint()),
  );
  // Nor does setting the attribute.
  const attribute = new MutationObserver(() => paint());
  attribute.observe(root, { attributeFilter: ["value"] });
  signal.addEventListener("abort", () => attribute.disconnect());
}

/** Attributes that stop password managers offering to fill a field that holds no credential. */
export const passwordManagerIgnore = {
  "data-1p-ignore": true,
  "data-bwignore": true,
  "data-lpignore": "true",
  "data-form-type": "other",
};

/**
 * In a label, a checkbox, radio or switch takes exactly the first line, however the label is
 * aligned. The control sets `--control-size` to its own height.
 */
export const inLabelClass =
  "[:is(label,[data-slot=label])>&]:self-start [:is(label,[data-slot=label])>&]:my-[calc((1lh-var(--control-size))/2)]!";

/**
 * Room around a checkbox, radio or switch that can be pressed too. As wide as the padding of a
 * table cell. On a touch screen the SDK gives it more.
 */
export const hitAreaClass =
  "relative not-pointer-coarse:after:absolute not-pointer-coarse:after:-inset-2";

let quietLabels = false;

/**
 * A label focuses its checkbox, switch or radio from script, which browsers ring like keyboard
 * focus. Focusing it first, without the ring, leaves the label's own call nothing to do.
 */
export function quietLabelFocus() {
  if (quietLabels) return;
  quietLabels = true;
  const toggle = "[role=checkbox], [role=switch], [role=radio]";
  document.addEventListener(
    "click",
    (event) => {
      // A click without a detail came from the keyboard or from code.
      if (!event.detail) return;
      const label = (event.target as Element).closest(
        "ui-label, ui-field-label",
      );
      if (!label) return;
      const id = label.getAttribute("for");
      const root = id ? document.getElementById(id) : label;
      const control = root?.matches(toggle)
        ? root
        : root?.querySelector(toggle);
      (control as HTMLElement | null | undefined)?.focus({
        focusVisible: false,
        preventScroll: true,
      } as FocusOptions);
    },
    true,
  );
}
