/** The code a button stands beside. With one code per tab, that of its own tab. */
export function codeBeside(button: Element) {
  const code = '[data-slot="code-block-content"] pre';
  let around = button.parentElement;
  while (around && !around.querySelector(code)) around = around.parentElement;
  return around?.querySelector(code)?.textContent.trimEnd() ?? "";
}

/**
 * Only code that overflows takes focus, so the arrow keys can scroll it. A block can hold several,
 * one per tab, so this is kept on the element and not in the block's state.
 */
export function focusWhenScrolling(el: HTMLElement) {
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
