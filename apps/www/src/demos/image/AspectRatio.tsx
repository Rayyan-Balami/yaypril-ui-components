import { Image } from "@/components/ui/image";

export function ImageAspectRatioDemo() {
  return (
    <>
      <Image
        src="/lightbox/two.avif"
        alt="Prayer flags around a white stupa"
        loading="lazy"
        className="aspect-video w-60 rounded-md border object-cover"
      />
      <Image
        src="/lightbox/one.avif"
        alt="Stone shrines under a large tree"
        loading="lazy"
        className="aspect-square w-36 rounded-md border object-cover object-top"
      />
    </>
  );
}
