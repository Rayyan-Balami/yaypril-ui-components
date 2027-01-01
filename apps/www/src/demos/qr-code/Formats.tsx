import { QrCode } from "@/components/ui/qr-code";

export function QrCodeFormatsDemo() {
  return (
    <>
      <figure className="flex flex-col items-center gap-2 text-sm">
        <QrCode
          value="WIFI:T:WPA;S:Tea house;P:dalbhat24;;"
          aria-label="QR code that joins the Wi-Fi"
        />
        <figcaption>Join the Wi-Fi</figcaption>
      </figure>
      <figure className="flex flex-col items-center gap-2 text-sm">
        <QrCode
          value="mailto:hello@example.com?subject=Hello"
          aria-label="QR code that writes an email"
        />
        <figcaption>Write an email</figcaption>
      </figure>
      <figure className="flex flex-col items-center gap-2 text-sm">
        <QrCode value="tel:+15550100" aria-label="QR code that makes a call" />
        <figcaption>Make a call</figcaption>
      </figure>
    </>
  );
}
