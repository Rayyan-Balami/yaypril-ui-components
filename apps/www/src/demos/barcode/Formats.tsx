import { Barcode } from "@/components/ui/barcode";

export function BarcodeFormatsDemo() {
  return (
    <>
      <Barcode format="ean13" value="4006381333931" showValue />
      <Barcode format="upc" value="036000291452" showValue />
      <Barcode format="ean8" value="96385074" showValue />
    </>
  );
}
