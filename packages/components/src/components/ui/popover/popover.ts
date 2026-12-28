import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** The title and description at the top of a Popover. */
const popoverHeader = definePrimitive({
  name: "popover-header",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(popoverHeader, { root: "yp-popover-header" });
