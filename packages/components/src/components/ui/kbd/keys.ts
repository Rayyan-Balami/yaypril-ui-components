/** What the browser calls the keys whose cap says something else. */
const names: Record<string, string> = {
  "⌘": "Meta",
  cmd: "Meta",
  command: "Meta",
  "⌃": "Control",
  ctrl: "Control",
  "⌥": "Alt",
  option: "Alt",
  "⇧": "Shift",
  "↵": "Enter",
  return: "Enter",
  "⇥": "Tab",
  "⌫": "Backspace",
  esc: "Escape",
  space: " ",
  "↑": "ArrowUp",
  "↓": "ArrowDown",
  "←": "ArrowLeft",
  "→": "ArrowRight",
};

/** Whether the event is for the key a cap names. */
function matches({ key, code, altKey }: KeyboardEvent, cap: string) {
  const name = (names[cap.toLowerCase()] ?? cap).toLowerCase();
  // On a Mac, Option turns a letter into a symbol, so the letter is only in the code.
  return (
    key.toLowerCase() === name ||
    (altKey && code.toLowerCase() === `key${name}`)
  );
}

/**
 * Tells `onChange` when the key a cap names goes down and comes up. It listens on the window,
 * before anything on the page can stop the event. Returns a stop.
 */
export function followKey(cap: string, onChange: (pressed: boolean) => void) {
  const stop = new AbortController();
  const { signal } = stop;
  const release = () => onChange(false);
  window.addEventListener(
    "keydown",
    (event) => {
      if (matches(event, cap)) onChange(true);
    },
    { capture: true, signal },
  );
  window.addEventListener(
    "keyup",
    (event) => {
      // A Mac never reports the release of a key held with Command.
      if (event.key === "Meta" || matches(event, cap)) release();
    },
    { capture: true, signal },
  );
  window.addEventListener("blur", release, { signal });
  return () => stop.abort();
}
