import { Image } from "@/components/ui/image";
import { Lightbox, LightboxTrigger } from "@/components/ui/lightbox";

export function LightboxSidebarDemo() {
  return (
    <>
      <div className="flex w-full flex-col items-center gap-2">
        <p className="text-xs text-muted-foreground">sidebar open</p>
        <Lightbox
          defaultSidebarOpen
          className="mx-auto flex w-fit max-w-full gap-4 overflow-x-auto p-1 scroll-fade-x scrollbar-thin"
        >
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/two.avif"
              alt="Prayer flags around a white stupa"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/one.avif"
              alt="Stone shrines under a large tree"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/five.avif"
              alt="Village street lined with flowering vines"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
        </Lightbox>
      </div>
      <div className="flex w-full flex-col items-center gap-2">
        <p className="text-xs text-muted-foreground">no counter</p>
        <Lightbox
          counter={false}
          className="mx-auto flex w-fit max-w-full gap-4 overflow-x-auto p-1 scroll-fade-x scrollbar-thin"
        >
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/six.avif"
              alt="Painted dragon coiled around a pillar"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/three.avif"
              alt="Snow peak above green hills"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/two.avif"
              alt="Prayer flags around a white stupa"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
        </Lightbox>
      </div>
      <div className="flex w-full flex-col items-center gap-2">
        <p className="text-xs text-muted-foreground">no sidebar</p>
        <Lightbox
          sidebar={false}
          className="mx-auto flex w-fit max-w-full gap-4 overflow-x-auto p-1 scroll-fade-x scrollbar-thin"
        >
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/five.avif"
              alt="Village street lined with flowering vines"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/four.avif"
              alt="Tiled temple roofs with red trim"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
          <LightboxTrigger className="shrink-0">
            <Image
              src="/lightbox/six.avif"
              alt="Painted dragon coiled around a pillar"
              className="h-32 w-auto max-w-none rounded-md border"
            />
          </LightboxTrigger>
        </Lightbox>
      </div>
    </>
  );
}
