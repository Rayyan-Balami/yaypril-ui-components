import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import type { QrCodeErrorCorrection } from "./encode";

type QrCodeOptions = {
  /** What a scan gives. */
  value?: string;
  /** How much of the code can be lost before it stops scanning. */
  errorCorrection?: QrCodeErrorCorrection;
};

/** A QR code. It arrives drawn, and is drawn again when its `value` changes. */
const qrCode = definePrimitive({
  name: "qr-code",
  options: { value: "string", errorCorrection: "string" },
  state: (_options: QrCodeOptions) => ({ invalid: false }),
  api: (context) => {
    let drawn = JSON.stringify(context.options());
    const draw = async (options: QrCodeOptions) => {
      const wanted = JSON.stringify(options);
      if (wanted === drawn) return;
      drawn = wanted;
      // Only a code that changes loads the encoder.
      const { encodeQrCode } = await import("./encode");
      // The value changed again while it loaded.
      if (wanted !== drawn) return;
      const svg = context.element("root")?.querySelector("svg");
      const path = svg?.querySelector("path");
      try {
        const code = encodeQrCode(
          options.value ?? "",
          options.errorCorrection ?? "M",
        );
        svg?.setAttribute("viewBox", `0 0 ${code.size} ${code.size}`);
        path?.setAttribute("d", code.path);
        context.store.set({ invalid: false });
      } catch {
        // Too long for a QR code. The old one would scan as something else, so it goes.
        path?.setAttribute("d", "");
        context.store.set({ invalid: true });
      }
    };
    context.onOptions((options) => {
      void draw(options);
    });
    return {};
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ "data-invalid": state.invalid ? "" : undefined }),
    }),
    logo: slot({}),
  }),
});

createParts(qrCode, { root: "yp-qr-code", logo: "yp-qr-code-logo" });
