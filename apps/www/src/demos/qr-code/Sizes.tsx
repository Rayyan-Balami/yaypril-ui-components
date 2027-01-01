import { QrCode } from "@/components/ui/qr-code";

export function QrCodeSizesDemo() {
  return (
    <>
      <QrCode
        value="https://ui.yaypril.com"
        aria-label="QR code for this site"
        className="size-24"
      />
      <QrCode
        value="https://ui.yaypril.com"
        aria-label="QR code for this site"
      />
      <QrCode
        value="https://ui.yaypril.com"
        aria-label="QR code for this site"
        className="size-56"
      />
    </>
  );
}
