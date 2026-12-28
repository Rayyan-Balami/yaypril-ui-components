/** The kind of barcode. The last three are for the number of a product. */
export type BarcodeFormat = "code128" | "ean13" | "ean8" | "upc";

/** How wide the thinnest bar is, in pixels, until a barcode is given a width. */
export const MODULE = 2;

/** The light space a scanner needs at each end, in modules: the widest any of the formats asks for. */
const QUIET_ZONE = 11;

/** Code 128: the widths of the bars and spaces of each symbol, starting with a bar. */
const SYMBOLS =
  "212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112".split(
    " ",
  );
const TO_PAIRS = 99;
const TO_TEXT = 100;
const START_TEXT = 104;
const START_PAIRS = 105;
const STOP = 106;

/** EAN: the seven modules of each digit in the left half. */
const DIGITS =
  "0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011".split(
    " ",
  );
/** EAN-13: which digits of the left half are mirrored (G), which is how the first digit is written. */
const MIRRORED =
  "LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL".split(
    " ",
  );

/** Text one character a symbol, and long runs of digits two a symbol, which is half as wide. */
function code128(value: string) {
  if (!/^[ -~]+$/.test(value))
    throw new Error(
      `A Code 128 barcode holds plain letters, digits and signs, not ${JSON.stringify(value)}. A QR code holds anything.`,
    );
  const symbols: number[] = [];
  const runs = value
    .split(/((?:\d\d){3,}|^(?:\d\d){2,}|(?:\d\d){2,}$)/)
    .map((text, i) => ({ text, pairs: i % 2 === 1 }))
    .filter(({ text }) => text);
  for (const { text, pairs } of runs) {
    if (symbols.length) symbols.push(pairs ? TO_PAIRS : TO_TEXT);
    else symbols.push(pairs ? START_PAIRS : START_TEXT);
    if (pairs)
      symbols.push(...(text.match(/\d\d/g) ?? []).map((pair) => Number(pair)));
    else symbols.push(...[...text].map((char) => char.charCodeAt(0) - 32));
  }
  const check = symbols.reduce((sum, symbol, i) => sum + symbol * (i || 1), 0);
  return [...symbols, check % 103, STOP]
    .map((symbol) =>
      [...SYMBOLS[symbol]]
        .map((width, i) => (i % 2 ? "0" : "1").repeat(Number(width)))
        .join(""),
    )
    .join("");
}

/** A product number of `length` digits. Without its last digit, the check digit is worked out. */
function withCheckDigit(value: string, length: number) {
  const digits = [...value].map(Number);
  if (
    !/^\d+$/.test(value) ||
    length - value.length > 1 ||
    value.length > length
  )
    throw new Error(
      `This barcode needs ${length} digits, or ${length - 1} to have the last worked out, not ${JSON.stringify(value)}.`,
    );
  // Every other digit counts three times, ending with the one before the check digit.
  const sum = digits
    .slice(0, length - 1)
    .reduce((total, n, i) => total + n * ((length - i) % 2 ? 1 : 3), 0);
  const check = (10 - (sum % 10)) % 10;
  if (value.length === length && digits[length - 1] !== check)
    throw new Error(
      `The last digit of ${value} should be ${check}: check the number for a typing mistake.`,
    );
  return value.slice(0, length - 1) + check;
}

const flip = (modules: string) =>
  modules.replace(/./g, (module) => (module === "1" ? "0" : "1"));

/** The two halves of an EAN code between its guard bars. `sides` has a letter for each left digit. */
function ean(digits: string, sides: string) {
  const right = (digit: string) => flip(DIGITS[Number(digit)]);
  const left = (digit: string, i: number) =>
    sides[i] === "G"
      ? [...right(digit)].reverse().join("")
      : DIGITS[Number(digit)];
  const all = [...digits];
  const half = sides.length;
  return `101${all.slice(0, half).map(left).join("")}01010${all.slice(half).map(right).join("")}101`;
}

const ean13 = (digits: string) =>
  ean(digits.slice(1), MIRRORED[Number(digits[0])]);

const formats: Record<
  BarcodeFormat,
  (value: string) => { modules: string; text: string }
> = {
  code128: (value) => ({ modules: code128(value), text: value }),
  ean13: (value) => {
    const text = withCheckDigit(value, 13);
    return { modules: ean13(text), text };
  },
  ean8: (value) => {
    const text = withCheckDigit(value, 8);
    return { modules: ean(text, "LLLL"), text };
  },
  // The same bars as an EAN-13 that starts with 0.
  upc: (value) => {
    const text = withCheckDigit(value, 12);
    return { modules: ean13(`0${text}`), text };
  },
};

/** The bars for `value` as one SVG path of height 1, their width in modules, and the text they hold. */
export function encodeBarcode(value: string, format: BarcodeFormat) {
  const { modules, text } = formats[format](value);
  const path = [...modules.matchAll(/1+/g)]
    .map(
      ({ 0: bar, index }) =>
        `M${index + QUIET_ZONE} 0h${bar.length}v1h-${bar.length}z`,
    )
    .join("");
  return { path, text, width: modules.length + 2 * QUIET_ZONE };
}
