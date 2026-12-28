import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** What sits beside the input, inside its border. */
const inputGroupAddon = definePrimitive({
  name: "input-group-addon",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(inputGroupAddon, {
  root: "yp-input-group-addon",
});

/** A line between an addon and the input. */
const inputGroupSeparator = definePrimitive({
  name: "input-group-separator",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(inputGroupSeparator, {
  root: "yp-input-group-separator",
});

/** Plain text inside the group, such as a unit. */
const inputGroupText = definePrimitive({
  name: "input-group-text",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(inputGroupText, {
  root: "yp-input-group-text",
});
