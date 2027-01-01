import { Image } from "@/components/ui/image";

export function ImageDemo() {
  return (
    <Image
      src="/lightbox/six.avif"
      alt="Painted dragon coiled around a pillar"
      className="h-auto w-full max-w-md rounded-md border"
    />
  );
}
