import { Icon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";

export function ImageBrokenDemo() {
  return (
    <Image
      src="/missing-image.webp"
      alt="A picture that does not exist"
      fallback={<Icon name="image" />}
      className="aspect-video w-60 rounded-md border"
    />
  );
}
