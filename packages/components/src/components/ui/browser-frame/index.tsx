import type { ComponentProps } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import {
  browserFrameAddressClass,
  browserFrameClass,
  browserFrameHeaderClass,
} from "./variants";

type BrowserFrameProps = ComponentProps<"div"> & {
  /** Address shown in the title bar. Leave it out for an empty address bar. */
  url?: string;
};

const dotClass = "size-[1cqw] rounded-full bg-border-strong";

/** A browser window around a screenshot or a video. */
function BrowserFrame({
  url,
  className,
  children,
  ...props
}: BrowserFrameProps) {
  return (
    // data-fluid says that it resizes to its width, so a lightbox lays it out at the larger size.
    <div
      data-slot="browser-frame"
      data-fluid=""
      className={cn(browserFrameClass, className)}
      {...props}
    >
      {/* Each icon has its own size: they fill their boxes differently, so equal boxes would look unequal. */}
      <div
        data-slot="browser-frame-header"
        data-part="header"
        aria-hidden="true"
        className={browserFrameHeaderClass}
      >
        <div className="flex items-center gap-[2cqw]">
          <div className="flex gap-[0.7cqw]">
            <span className={dotClass} />
            <span className={dotClass} />
            <span className={dotClass} />
          </div>
          <div className="flex items-center gap-[1.8cqw]">
            <Icon name="panel-left" className="size-[1.5cqw]" />
            <Icon name="chevron-left" className="size-[1.5cqw]" />
            <Icon name="chevron-right" className="size-[1.5cqw]" />
          </div>
        </div>
        <div className={browserFrameAddressClass}>
          <Icon
            name="shield"
            className="absolute start-[0.8cqw] size-[1.3cqw]"
          />
          <Icon name="lock" className="size-[1.2cqw]" />
          <span className="truncate">{url}</span>
          <Icon
            name="refresh"
            className="absolute end-[0.8cqw] size-[1.2cqw]"
          />
        </div>
        <div className="flex items-center justify-end gap-[1.8cqw]">
          <Icon name="share" className="size-[1.65cqw]" />
          <Icon name="plus" className="size-[1.9cqw]" />
          <Icon name="copy" className="size-[1.5cqw]" />
        </div>
      </div>
      {children}
    </div>
  );
}

export { BrowserFrame };
