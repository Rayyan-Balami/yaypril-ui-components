import { encode } from "uqr";

/** How much of a code can be lost before it stops scanning: about 7, 15, 25 or 30 percent. */
export type QrCodeErrorCorrection = "L" | "M" | "Q" | "H";

/** The light edge a scanner needs to find the code, in modules. */
const QUIET_ZONE = 4;

/** The dark modules of the QR code for `value` as one SVG path, and how many modules a side has. */
export function encodeQrCode(value: string, ecc: QrCodeErrorCorrection) {
  const { data, size } = encode(value, { ecc, border: QUIET_ZONE });
  let path = "";
  for (const [y, row] of data.entries()) {
    for (let x = 0; x < size; x++) {
      if (!row[x]) continue;
      const start = x;
      while (row[x + 1]) x++;
      const width = x + 1 - start;
      path += `M${start} ${y}h${width}v1h-${width}z`;
    }
  }
  return { path, size };
}
