import { definePrimitive } from "@ui-sdk/core";
import { createParts, wrappedChild } from "@ui-sdk/web";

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

type KbdOptions = {
  /** The key to light up for, by its cap ("⌘", "Esc") or its `KeyboardEvent.key`. */
  listen?: string;
};

/** A key cap. With `listen` it shows `data-pressed` while its key is held. */
const kbd = definePrimitive({
  name: "kbd",
  options: { listen: "string" },
  state: (_options: KbdOptions) => ({ pressed: false }),
  api: ({ options, store }) => ({
    /** Follows the key on the window, before anything on the page can stop the event. Returns a stop. */
    listen() {
      const { listen: cap } = options();
      if (!cap) return;
      const stop = new AbortController();
      const { signal } = stop;
      const release = () => store.set({ pressed: false });
      window.addEventListener(
        "keydown",
        (event) => {
          if (matches(event, cap)) store.set({ pressed: true });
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
    },
  }),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ "data-pressed": state.pressed ? "" : undefined }),
      bind: (_el, { api }) => api.listen(),
    }),
  }),
});

createParts(kbd, {
  root: { tag: "yp-kbd", target: wrappedChild("kbd"), display: "contents" },
});

/** Several keys pressed together. */
const kbdGroup = definePrimitive({
  name: "kbd-group",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(kbdGroup, {
  root: {
    tag: "yp-kbd-group",
    target: wrappedChild("kbd"),
    display: "contents",
  },
});
