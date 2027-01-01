import { Image } from "@/components/ui/image";
import { Lightbox, LightboxTrigger } from "@/components/ui/lightbox";

export function LightboxShapeDemo() {
  return (
    <Lightbox
      rounded
      bordered
      margin={32}
      className="mx-auto flex w-fit max-w-full gap-4 overflow-x-auto p-1 scroll-fade-x scrollbar-thin"
    >
      <LightboxTrigger className="shrink-0">
        <Image
          src="/lightbox/five.avif"
          alt="Village street lined with flowering vines"
          className="h-32 w-28 max-w-none rounded-xl border object-cover"
        />
      </LightboxTrigger>
      <LightboxTrigger className="shrink-0">
        <Image
          src="/lightbox/four.avif"
          alt="Tiled temple roofs with red trim"
          className="h-32 w-60 max-w-none rounded-xl border object-cover"
        />
      </LightboxTrigger>
    </Lightbox>
  );
}
