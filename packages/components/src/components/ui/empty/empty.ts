import { definePrimitive } from "@ui-sdk/core";
import { createParts, wrappedChild } from "@ui-sdk/web";

/** What a list or page shows when there is nothing in it yet. */
const empty = definePrimitive({
  name: "empty",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    content: slot({}),
    description: slot({}),
    header: slot({}),
    media: slot({}),
    title: slot({}),
  }),
});

createParts(empty, {
  root: "yp-empty",
  content: "yp-empty-content",
  description: {
    tag: "yp-empty-description",
    target: wrappedChild("p"),
    display: "contents",
  },
  header: "yp-empty-header",
  media: "yp-empty-media",
  title: "yp-empty-title",
});
