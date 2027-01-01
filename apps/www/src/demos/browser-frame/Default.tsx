import { BrowserFrame } from "@/components/ui/browser-frame";
import { Image } from "@/components/ui/image";

export function BrowserFrameDemo() {
  return (
    <BrowserFrame url="example.com/photos" className="w-full max-w-xl">
      <Image
        src="/lightbox/six.avif"
        alt="Painted dragon coiled around a pillar"
      />
    </BrowserFrame>
  );
}
