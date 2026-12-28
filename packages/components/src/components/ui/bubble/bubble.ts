import { definePrimitive } from "@ui-sdk/core";
import { createParts, wrappedChild } from "@ui-sdk/web";

/** The box around a chat message, with its reactions. */
const bubble = definePrimitive({
  name: "bubble",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}), content: slot({}), reactions: slot({}) }),
});

createParts(bubble, {
  root: "yp-bubble",
  content: {
    tag: "yp-bubble-content",
    target: wrappedChild('[data-slot="bubble-content"]'),
    display: "contents",
  },
  reactions: "yp-bubble-reactions",
});

/** Bubbles one person sent in a row. */
const bubbleGroup = definePrimitive({
  name: "bubble-group",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(bubbleGroup, { root: "yp-bubble-group" });
