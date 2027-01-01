import { Badge } from "@/components/ui/badge";
import { Image } from "@/components/ui/image";
import { Lightbox, LightboxTrigger } from "@/components/ui/lightbox";

export function LightboxDemo() {
  return (
    <Lightbox
      defaultSidebarOpen
      className="mx-auto flex w-fit max-w-full gap-4 overflow-x-auto p-1 scroll-fade-x scrollbar-thin"
    >
      <LightboxTrigger className="shrink-0" aria-label="A card made of HTML">
        <div className="flex h-32 w-56 flex-col justify-center gap-2 rounded-md border bg-card p-4">
          <Badge variant="secondary" className="self-start">
            HTML
          </Badge>
          <p className="text-sm font-medium text-foreground">Not an image</p>
          <p className="text-sm text-muted-foreground">
            This card is a component, enlarged like any picture.
          </p>
        </div>
      </LightboxTrigger>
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
      <LightboxTrigger className="shrink-0">
        <Image
          src="/lightbox/three.avif"
          alt="Snow peak above green hills"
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
      <LightboxTrigger className="shrink-0">
        <Image
          src="/lightbox/four.avif"
          alt="Tiled temple roofs with red trim"
          className="h-32 w-auto max-w-none rounded-md border"
        />
      </LightboxTrigger>
    </Lightbox>
  );
}
