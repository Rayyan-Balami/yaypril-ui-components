import { Image } from "@/components/ui/image";
import { Lightbox, LightboxTrigger } from "@/components/ui/lightbox";

const first = [
  {
    src: "/lightbox/two.avif",
    alt: "Prayer flags around a white stupa",
  },
  {
    src: "/lightbox/one.avif",
    alt: "Stone shrines under a large tree",
  },
  {
    src: "/lightbox/five.avif",
    alt: "Village street lined with flowering vines",
  },
];
const second = [
  {
    src: "/lightbox/three.avif",
    alt: "Snow peak above green hills",
  },
  {
    src: "/lightbox/six.avif",
    alt: "Painted dragon coiled around a pillar",
  },
  {
    src: "/lightbox/four.avif",
    alt: "Tiled temple roofs with red trim",
  },
];

export function LightboxDirectionsDemo() {
  return (
    <>
      {(
        [
          ["horizontal", first],
          ["vertical", second],
        ] as const
      ).map(([direction, pictures]) => (
        <div
          key={direction}
          className="flex w-full flex-col items-center gap-2"
        >
          <p className="text-xs text-muted-foreground">{direction}</p>
          <Lightbox
            direction={direction}
            className="mx-auto flex w-fit max-w-full gap-4 overflow-x-auto p-1 scroll-fade-x scrollbar-thin"
          >
            {pictures.map((picture) => (
              <LightboxTrigger key={picture.src} className="shrink-0">
                <Image
                  {...picture}
                  className="h-32 w-auto max-w-none rounded-md border"
                />
              </LightboxTrigger>
            ))}
          </Lightbox>
        </div>
      ))}
    </>
  );
}
