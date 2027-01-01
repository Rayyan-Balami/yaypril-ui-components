import { createChange, definePrimitive } from "@ui-sdk/core";
import { createParts, wrappedButton } from "@ui-sdk/web";

type CodeBlockOptions = {
  /** Whether a collapsible block starts open. */
  defaultExpanded?: boolean;
  /** Fired as `expandedchange` when Expand or Collapse is pressed. */
  onExpandedChange?: (expanded: boolean) => void;
};

// Only code that overflows takes focus, so the arrow keys can scroll it. A block can hold
// several, one per tab, so this is kept on the element and not in the block's state.
function focusWhenScrolling(el: HTMLElement) {
  // A tabindex the page wrote is left alone.
  if (el.hasAttribute("tabindex")) return;
  const names = ["tabindex", "role", "aria-label"];
  const reset = () => {
    for (const name of names) el.removeAttribute(name);
  };
  const watch = new ResizeObserver(() => {
    const scrolls =
      el.scrollWidth > el.clientWidth + 1 ||
      // Collapsed code hides what is below, and keys cannot scroll to it.
      (el.scrollHeight > el.clientHeight + 1 &&
        getComputedStyle(el).overflowY !== "hidden");
    if (!scrolls) return reset();
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Scrollable code");
  });
  watch.observe(el);
  if (el.firstElementChild) watch.observe(el.firstElementChild);
  return () => {
    watch.disconnect();
    reset();
  };
}

/** Gives a copy button without a text of its own the code beside it, so the page holds it once. */
function fillCopyButton({ target }: MouseEvent) {
  const button = (target as Element).closest<HTMLElement & { text?: string }>(
    "yp-copy-button:not([text])",
  );
  // With one code per tab, the closest is the one of the same tab.
  let around = button?.parentElement;
  while (around && !around.querySelector("yp-code-block-content pre"))
    around = around.parentElement;
  const code = around?.querySelector("yp-code-block-content pre");
  if (button && code) button.text = code.textContent.trimEnd();
}

/** A block of code with Expand and Collapse for `collapsible` content. */
const codeBlock = definePrimitive({
  name: "code-block",
  options: { defaultExpanded: "boolean", onExpandedChange: "callback" },
  state: (options: CodeBlockOptions) => ({
    expanded: options.defaultExpanded ?? false,
    // The collapsed code is all showing, so it needs no button.
    fits: false,
  }),
  api: (context) => {
    const change = createChange(context);
    return {
      toggle: (event?: Event) =>
        change("expanded", !context.store.get().expanded, {
          reason: "press",
          event,
        }),
    };
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        "data-expanded": state.expanded ? "" : undefined,
      }),
      bind: (el) => {
        el.addEventListener("click", fillCopyButton, true);
        return () => el.removeEventListener("click", fillCopyButton, true);
      },
    }),
    expand: slot({
      attrs: (state, part) => ({
        type: "button",
        "aria-expanded": String(state.expanded),
        "aria-controls": `${part.id}-content`,
      }),
      press: ({ api }) => api.toggle(),
    }),
    content: slot<{ collapsible?: boolean }>({
      props: { collapsible: "boolean" },
      // A block can hold several, one per tab: only the collapsible one is pointed at.
      attrs: (_state, part) => ({
        id: part.props.collapsible ? `${part.id}-content` : undefined,
      }),
      bind: (el, part) => {
        const stopFocus = focusWhenScrolling(el);
        if (!part.props.collapsible) return stopFocus;
        // It has no height yet inside a closed tab or <details>.
        const measure = () => {
          if (part.store.get().expanded) return;
          part.store.set({
            fits: el.clientHeight > 0 && el.scrollHeight <= el.clientHeight + 1,
          });
        };
        const fit = new ResizeObserver(measure);
        fit.observe(el);
        // Short code that started expanded keeps its size on "Collapse", so it is measured here.
        let was = part.store.get().expanded;
        const stop = part.store.subscribe(() => {
          const { expanded } = part.store.get();
          if (was && !expanded) {
            el.scrollTop = 0;
            requestAnimationFrame(measure);
          }
          was = expanded;
        });
        return () => {
          fit.disconnect();
          stop();
          stopFocus?.();
        };
      },
    }),
    footer: slot({
      attrs: (state) => ({ hidden: state.fits ? "" : undefined }),
    }),
    actions: slot({}),
    header: slot({}),
    line: slot({}),
    title: slot({}),
  }),
});

createParts(codeBlock, {
  root: "yp-code-block",
  expand: {
    tag: "yp-code-block-expand",
    target: wrappedButton,
    display: "contents",
  },
  content: "yp-code-block-content",
  footer: "yp-code-block-footer",
  actions: "yp-code-block-actions",
  header: "yp-code-block-header",
  line: "yp-code-block-line",
  title: "yp-code-block-title",
});
