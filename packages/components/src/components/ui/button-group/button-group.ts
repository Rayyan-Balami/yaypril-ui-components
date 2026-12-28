import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** Buttons joined into one control. */
const buttonGroup = definePrimitive({
  name: "button-group",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}), separator: slot({}), text: slot({}) }),
});

createParts(buttonGroup, {
  root: "yp-button-group",
  separator: "yp-button-group-separator",
  text: "yp-button-group-text",
});
