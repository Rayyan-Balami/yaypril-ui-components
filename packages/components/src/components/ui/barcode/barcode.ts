import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import { type BarcodeFormat, encodeBarcode, MODULE } from "./encode";

type BarcodeOptions = {
  /** What a scan gives. */
  value?: string;
  /** The kind of barcode. */
  format?: BarcodeFormat;
};

/** A barcode. It arrives drawn, and is drawn again when its `value` changes. */
const barcode = definePrimitive({
  name: "barcode",
  options: { value: "string", format: "string" },
  state: (_options: BarcodeOptions) => ({ invalid: false }),
  api: (context) => {
    let drawn = JSON.stringify(context.options());
    context.onOptions((options) => {
      const wanted = JSON.stringify(options);
      if (wanted === drawn) return;
      drawn = wanted;
      const root = context.element("root");
      const svg = root?.querySelector("svg");
      const path = svg?.querySelector("path");
      const text = root?.querySelector('[data-slot="barcode-value"]');
      try {
        const code = encodeBarcode(
          options.value ?? "",
          options.format ?? "code128",
        );
        svg?.setAttribute("viewBox", `0 0 ${code.width} 1`);
        root?.style.setProperty("--barcode-width", `${code.width * MODULE}px`);
        path?.setAttribute("d", code.path);
        if (text) text.textContent = code.text;
        context.store.set({ invalid: false });
      } catch {
        // The format cannot hold this. The old bars would scan as something else, so they go.
        path?.setAttribute("d", "");
        if (text) text.textContent = "";
        context.store.set({ invalid: true });
      }
    });
    return {};
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ "data-invalid": state.invalid ? "" : undefined }),
    }),
    value: slot({}),
  }),
});

createParts(barcode, { root: "yp-barcode", value: "yp-barcode-value" });
