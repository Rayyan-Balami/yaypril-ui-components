import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/ui/utils";
import { type BarcodeFormat, encodeBarcode, MODULE } from "./encode";
import { barcodeBarsClass, barcodeClass, barcodeValueClass } from "./variants";

type BarcodeProps = Omit<ComponentProps<"div">, "children"> & {
  /** What a scan gives. A product number may leave out its last digit, which is then worked out. */
  value: string;
  /** The kind of barcode. Defaults to "code128", which holds letters and digits. */
  format?: BarcodeFormat;
  /** Prints the value under the bars. Screen readers are told it either way. */
  showValue?: boolean;
};

/** The bars, or nothing when the format cannot hold the value, as while someone types it. */
function encode(value: string, format: BarcodeFormat) {
  try {
    return encodeBarcode(value, format);
  } catch {
    return undefined;
  }
}

/** A barcode. With a value the format cannot hold it is blank, and has `data-invalid`. */
function Barcode({
  value,
  format = "code128",
  showValue = false,
  className,
  style,
  ...props
}: BarcodeProps) {
  const code = encode(value, format);
  // A blank one keeps some width, so the page does not jump while someone types.
  const width = code?.width ?? 100;
  return (
    <div
      data-slot="barcode"
      data-invalid={code ? undefined : ""}
      className={cn(barcodeClass, className)}
      style={
        { "--barcode-width": `${width * MODULE}px`, ...style } as CSSProperties
      }
      {...props}
    >
      {/* Not an icon: this drawing is the value itself. */}
      <svg
        viewBox={`0 0 ${width} 1`}
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
        className={barcodeBarsClass}
      >
        <path d={code?.path} />
      </svg>
      <span className="sr-only">Barcode</span>
      <span
        data-slot="barcode-value"
        className={showValue ? barcodeValueClass : "sr-only"}
      >
        {code?.text}
      </span>
    </div>
  );
}

export { Barcode, type BarcodeFormat };
