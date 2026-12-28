import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** A message that stands out on the page. */
const alert = definePrimitive({
  name: "alert",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    action: slot({}),
    description: slot({}),
    title: slot({}),
  }),
});

createParts(alert, {
  root: "yp-alert",
  action: "yp-alert-action",
  description: "yp-alert-description",
  title: "yp-alert-title",
});
