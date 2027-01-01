import { BrowserFrame } from "@/components/ui/browser-frame";
import { Image } from "@/components/ui/image";
import { Lightbox, LightboxTrigger } from "@/components/ui/lightbox";

export function BrowserFrameLightboxDemo() {
  return (
    <Lightbox rounded bordered>
      <LightboxTrigger aria-label="Open the photo">
        <BrowserFrame url="example.com/photos">
          <Image
            src="/lightbox/six.avif"
            alt="Painted dragon coiled around a pillar"
          />
        </BrowserFrame>
      </LightboxTrigger>
    </Lightbox>
  );
}
