/** The box. Black on white in both themes: many scanners cannot read light bars on a dark page. It stays so in print and in a high contrast mode, which would change or drop these colours. */
export const barcodeClass =
  "inline-flex h-20 w-(--barcode-width) max-w-full flex-col gap-1 overflow-hidden rounded-lg bg-white py-2 align-top text-black forced-color-adjust-none [print-color-adjust:exact]";

/** The bars. */
export const barcodeBarsClass = "block min-h-0 w-full flex-1";

/** The value under the bars. */
export const barcodeValueClass =
  "text-center font-mono text-xs tracking-widest";
