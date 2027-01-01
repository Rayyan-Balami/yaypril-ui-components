"use client";

import { useState } from "react";
import { Image } from "@/components/ui/image";
import { Lightbox, LightboxTrigger } from "@/components/ui/lightbox";

export function LightboxEventsDemo() {
  const [last, setLast] = useState("none yet");
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <Lightbox
        onOpenChange={(open) => setLast(`openchange: ${open}`)}
        onIndexChange={(index) => setLast(`indexchange: ${index}`)}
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
      <p className="text-sm text-muted-foreground">
        Last event: <output>{last}</output>
      </p>
    </div>
  );
}
