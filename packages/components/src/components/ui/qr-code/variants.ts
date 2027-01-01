/** The box. Black on white in both themes: many scanners cannot read a light code on a dark page. It stays so in print and in a high contrast mode, which would change or drop these colours. */
export const qrCodeClass =
  "relative inline-block aspect-square size-40 max-w-full shrink-0 overflow-hidden rounded-lg bg-white align-top text-black forced-color-adjust-none [print-color-adjust:exact]";

/** The white square in the middle, for a logo. */
export const qrCodeLogoClass =
  "absolute inset-0 m-auto flex size-1/5 items-center justify-center rounded-sm bg-white p-[3%] *:size-full";
