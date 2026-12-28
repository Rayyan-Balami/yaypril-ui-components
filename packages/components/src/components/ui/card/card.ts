import { definePrimitive } from "@ui-sdk/core";
import { createParts, wrappedChild } from "@ui-sdk/web";

/** A surface that groups related content. */
const card = definePrimitive({
  name: "card",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    action: slot({}),
    content: slot({}),
    description: slot({}),
    footer: slot({}),
    header: slot({}),
    title: slot({}),
  }),
});

createParts(card, {
  root: "yp-card",
  action: "yp-card-action",
  content: "yp-card-content",
  description: {
    tag: "yp-card-description",
    target: wrappedChild("p"),
    display: "contents",
  },
  footer: "yp-card-footer",
  header: "yp-card-header",
  title: "yp-card-title",
});
