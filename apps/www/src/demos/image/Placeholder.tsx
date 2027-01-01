import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

// The same picture, 12 pixels wide.
const tiny =
  "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoMAAgABABoJbACdAEU6Y6BtIAA/WtFYXW6mux06eWLsgDSFtNQPVTRHFxv2t0V7DoVqmULweaCy6rX4ZDc7J2BKeGFeRDbf+aQnpQO32cAAA==";

export function ImagePlaceholderDemo() {
  const [time, setTime] = useState(0);
  return (
    <>
      {/* A new key and address, or the browser would have them at once. */}
      <div key={time} className="flex flex-wrap justify-center gap-4">
        <Image
          src={`/lightbox/two.avif?${time}`}
          alt="Prayer flags around a white stupa"
          placeholder="skeleton"
          className="aspect-video w-60 rounded-md border"
        />
        <Image
          src={`/lightbox/six.avif?${time}`}
          alt="Painted dragon coiled around a pillar"
          placeholder={tiny}
          className="aspect-video w-60 rounded-md border"
        />
      </div>
      <Button variant="outline" onClick={() => setTime(Date.now())}>
        Load again
      </Button>
    </>
  );
}
