import { Image } from "@/components/ui/image";

export function ImageBrokenDemo() {
  return (
    <div className="w-60 rounded-md bg-muted">
      <Image
        src="/missing-image.webp"
        alt="A picture that does not exist"
        className="aspect-video w-full rounded-md"
      />
    </div>
  );
}
