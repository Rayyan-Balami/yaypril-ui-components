import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** The text of a field whose control is beside it. */
const fieldContent = definePrimitive({
  name: "field-content",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(fieldContent, { root: "yp-field-content" });

/** The name of a field that is inside its label. */
const fieldTitle = definePrimitive({
  name: "field-title",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(fieldTitle, { root: "yp-field-title" });

/** A line between fields, with or without text. */
const fieldSeparator = definePrimitive({
  name: "field-separator",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(fieldSeparator, { root: "yp-field-separator" });
