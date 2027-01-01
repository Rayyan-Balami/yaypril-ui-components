import { Image } from "@/components/ui/image";
import { Lightbox, LightboxTrigger } from "@/components/ui/lightbox";

export function LightboxSingleDemo() {
  return (
    <Lightbox className="mx-auto flex w-fit max-w-full gap-4 overflow-x-auto p-1 scroll-fade-x scrollbar-thin">
      <LightboxTrigger className="shrink-0">
        <Image
          src="/lightbox/six.avif"
          alt="Painted dragon coiled around a pillar"
          className="h-32 w-auto max-w-none rounded-md border"
        />
      </LightboxTrigger>
    </Lightbox>
  );
}
