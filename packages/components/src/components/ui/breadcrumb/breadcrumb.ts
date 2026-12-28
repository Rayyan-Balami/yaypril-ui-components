import { definePrimitive } from "@ui-sdk/core";
import { createParts, wrappedChild } from "@ui-sdk/web";

/** The trail of pages above the current one. */
const breadcrumb = definePrimitive({
  name: "breadcrumb",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    ellipsis: slot({}),
    item: slot({}),
    link: slot({}),
    list: slot({}),
    page: slot({}),
    separator: slot({}),
  }),
});

createParts(breadcrumb, {
  root: "yp-breadcrumb",
  ellipsis: "yp-breadcrumb-ellipsis",
  item: "yp-breadcrumb-item",
  link: {
    tag: "yp-breadcrumb-link",
    target: wrappedChild("a"),
    display: "contents",
  },
  list: {
    tag: "yp-breadcrumb-list",
    target: wrappedChild("ol"),
    display: "contents",
  },
  page: "yp-breadcrumb-page",
  separator: "yp-breadcrumb-separator",
});
