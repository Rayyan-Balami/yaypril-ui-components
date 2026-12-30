import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** Hands `format` to the number input, which takes an object and no attribute. */
const numberInputFormat = definePrimitive({
  name: "number-input-format",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      bind(el) {
        const root = el.closest("ui-number-input");
        if (root) root.format = JSON.parse(el.dataset.format ?? "{}");
      },
    }),
  }),
});

createParts(numberInputFormat, {
  root: "yp-number-input-format",
});
