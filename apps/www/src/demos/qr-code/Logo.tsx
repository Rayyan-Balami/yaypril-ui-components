import { Icon } from "@/components/ui/icon";
import { QrCode } from "@/components/ui/qr-code";

export function QrCodeLogoDemo() {
  return (
    <QrCode value="https://ui.yaypril.com" aria-label="QR code for this site">
      <Icon name="box" />
    </QrCode>
  );
}
