import { BrowserFrame } from "@/components/ui/browser-frame";
import { Image } from "@/components/ui/image";

export function BrowserFrameNoUrlDemo() {
  return (
    <BrowserFrame className="w-full max-w-sm">
      <Image
        src="/lightbox/six.avif"
        alt="Painted dragon coiled around a pillar"
      />
    </BrowserFrame>
  );
}
