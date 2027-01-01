import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";
import { encodeQrCode, type QrCodeErrorCorrection } from "./encode";
import { qrCodeClass, qrCodeLogoClass } from "./variants";

type QrCodeProps = ComponentProps<"div"> & {
  /** What a scan gives: a link, plain text, or a format phones know, such as "WIFI:" or "tel:". */
  value: string;
  /** What the code is for, such as "QR code for the menu". */
  "aria-label": string;
  /** How much can be lost before it stops scanning, from "L" to "H". Defaults to "M", or "H" with a logo. */
  errorCorrection?: QrCodeErrorCorrection;
};

/** The code, or nothing when the value is too long, as while someone types it. */
function draw(value: string, errorCorrection: QrCodeErrorCorrection) {
  try {
    return encodeQrCode(value, errorCorrection);
  } catch {
    return undefined;
  }
}

/** A QR code, with its children as a logo in the middle. With a value that is too long it is blank, and has `data-invalid`. */
function QrCode({
  value,
  errorCorrection,
  className,
  children,
  ...props
}: QrCodeProps) {
  const code = draw(value, errorCorrection ?? (children ? "H" : "M"));
  const size = code?.size ?? 1;
  return (
    <div
      data-slot="qr-code"
      data-invalid={code ? undefined : ""}
      role="img"
      className={cn(qrCodeClass, className)}
      {...props}
    >
      {/* Not an icon: this drawing is the value itself. */}
      <svg
        viewBox={`0 0 ${size} ${size}`}
        fill="currentColor"
        aria-hidden="true"
        className="block size-full"
      >
        <path d={code?.path} />
      </svg>
      {children && (
        <div data-slot="qr-code-logo" className={qrCodeLogoClass}>
          {children}
        </div>
      )}
    </div>
  );
}

export { QrCode, type QrCodeErrorCorrection };
