// A select and a menu open while the button is still held, and Chrome then drops `:active`.
// This marks the trigger until the pointer lets go, so it shrinks like every other button.
document.addEventListener(
  "pointerdown",
  (event) => {
    const trigger =
      event.button === 0 &&
      event.target instanceof Element &&
      event.target.closest(
        '[data-slot="select-trigger"], [data-slot="menu-trigger"]',
      );
    if (!trigger) return;
    trigger.setAttribute("data-press", "");
    const held = new AbortController();
    const release = () => {
      trigger.removeAttribute("data-press");
      held.abort();
    };
    for (const type of ["pointerup", "pointercancel"])
      window.addEventListener(type, release, {
        capture: true,
        signal: held.signal,
      });
  },
  true,
);

export {};
