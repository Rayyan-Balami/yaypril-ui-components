import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** One message of a chat: who sent it, what they said, and when. */
const message = definePrimitive({
  name: "message",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    avatar: slot({}),
    content: slot({}),
    header: slot({}),
    footer: slot({}),
  }),
});

createParts(message, {
  root: "yp-message",
  avatar: "yp-message-avatar",
  content: "yp-message-content",
  header: "yp-message-header",
  footer: "yp-message-footer",
});

/** Messages one person sent in a row. */
const messageGroup = definePrimitive({
  name: "message-group",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(messageGroup, { root: "yp-message-group" });
