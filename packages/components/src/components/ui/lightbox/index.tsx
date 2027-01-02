"use client";

import { type ChangeDetails, createController } from "@ui-sdk/core";
import { createParts, usePart, usePrimitive } from "@ui-sdk/react/primitive";
import { type ComponentProps, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { Dialog, DialogBackdrop, DialogContent } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { PanelButton } from "@/components/ui/panel-button";
import { useBreakpoint } from "@/hooks/react/use-breakpoint";
import { cn } from "@/lib/ui/utils";
import { type LightboxApi, type LightboxDialog, lightbox } from "./primitive";
import {
  lightboxBackdropClass,
  lightboxClass,
  lightboxCloseTriggerClass,
  lightboxContentClass,
  lightboxCountClass,
  lightboxFrameClass,
  lightboxItemTriggerClass,
  lightboxNavClass,
  lightboxNextTriggerClass,
  lightboxPrevTriggerClass,
  lightboxSidebarBackdropClass,
  lightboxSidebarClass,
  lightboxSidebarTriggerClass,
  lightboxToolbarClass,
  lightboxTriggerClass,
} from "./variants";

const Part = createParts(lightbox, {
  trigger: "button",
  frame: "div",
  count: "span",
  sidebar: "div",
  "sidebar-backdrop": "div",
  "sidebar-trigger": "button",
  "item-trigger": "button",
  toolbar: "div",
  "fit-trigger": "button",
  "zoom-in-trigger": "button",
  "zoom-out-trigger": "button",
  nav: "div",
  "prev-trigger": "button",
  "next-trigger": "button",
  "close-trigger": "button",
});

/** Makes a `controller` for a Lightbox: `close()`, `next()`, `previous()` and `goTo(index)` from anywhere. */
const createLightboxController = () =>
  createController<Pick<LightboxApi, "close" | "next" | "previous" | "goTo">>();

/** A group of items that enlarge in place. Every `LightboxTrigger` inside it joins, in page order. */
function Lightbox({
  direction = "freeform",
  thumbnailRatio = "4/5",
  margin = 0,
  rounded = false,
  bordered = false,
  loop = true,
  zoom = true,
  closeOnOutsidePress = true,
  defaultSidebarOpen = false,
  sidebar = true,
  counter = true,
  controller,
  onOpenChange,
  onIndexChange,
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  /** Which way the items go. "horizontal" uses left and right, "vertical" uses up and down with the buttons in a card at the side, "freeform" uses all four arrow keys. Defaults to "freeform". */
  direction?: "freeform" | "horizontal" | "vertical";
  /** Shape of each thumbnail in the sidebar, as a CSS aspect ratio such as "16/9", "1/1" or "4/5". Defaults to "4/5". */
  thumbnailRatio?: string;
  /** Space in pixels kept free around the enlarged content. Defaults to 0, so it fills the screen edge to edge. */
  margin?: number;
  /** Keep the original's rounded corners on the enlarged content. Defaults to false. */
  rounded?: boolean;
  /** Keep the original's border on the enlarged content. Defaults to false. */
  bordered?: boolean;
  /** Whether going past the last item returns to the first, and the other way round. Defaults to true. */
  loop?: boolean;
  /** Whether the content can be zoomed and panned. When false, the zoom buttons are hidden. Defaults to true. */
  zoom?: boolean;
  /** Close when clicking the empty space around the content. When false, only Esc and the close button close it. Defaults to true. */
  closeOnOutsidePress?: boolean;
  /** Whether the thumbnail sidebar is open when the lightbox opens. Only on a wide screen: on a small one it would cover the content. Defaults to false. */
  defaultSidebarOpen?: boolean;
  /** Whether there is a thumbnail sidebar, opened from the counter. Defaults to true. */
  sidebar?: boolean;
  /** Whether the "2 / 4" counter shows. With a sidebar, its button then shows a sidebar icon instead. Defaults to true. */
  counter?: boolean;
  /** Made by `createLightboxController`, to move or close it from elsewhere. */
  controller?: ReturnType<typeof createLightboxController>;
  /** Called before it opens or closes. */
  onOpenChange?: (open: boolean, details: ChangeDetails) => void;
  /** Called before another item comes up, with its index. */
  onIndexChange?: (index: number, details: ChangeDetails) => void;
}) {
  const [open, setOpen] = useState(false);
  const [thumbnails, setThumbnails] = useState<string[]>([]);
  // What is enlarged is measured right after these, so the page has to be up to date.
  const dialog = useMemo<LightboxDialog>(
    () => ({
      setOpen: (next) => flushSync(() => setOpen(next)),
      setThumbnails: (names) => flushSync(() => setThumbnails(names)),
    }),
    [],
  );
  const handle = usePrimitive(lightbox, {
    dialog,
    direction,
    margin,
    rounded,
    bordered,
    loop,
    zoom,
    closeOnOutsidePress,
    defaultSidebarOpen,
    controller,
    onOpenChange,
    onIndexChange,
  });
  const { setSmall } = handle.api;
  const small = useBreakpoint("max-md");
  useEffect(() => setSmall(small), [setSmall, small]);
  const vertical = direction === "vertical";

  return usePart(
    handle,
    "root",
    {},
    {
      ...props,
      className: cn(lightboxClass, className),
      children: (
        <>
          {children}
          <Dialog
            open={open}
            // Escape and Back ask it to close: the content flies home first.
            onOpenChange={(next, details) => {
              if (!next) void handle.api.close(details.event);
            }}
          >
            <DialogBackdrop
              data-part="backdrop"
              className={lightboxBackdropClass}
            />
            <DialogContent
              data-part="content"
              initialFocus="content"
              finalFocus="none"
              className={lightboxContentClass}
            >
              <Part.Frame aria-live="polite" className={lightboxFrameClass} />
              {sidebar && (
                <>
                  <Part.SidebarBackdrop
                    aria-hidden="true"
                    className={lightboxSidebarBackdropClass}
                  />
                  <Part.Sidebar className={lightboxSidebarClass}>
                    {thumbnails.map((name, i) => (
                      <Part.ItemTrigger
                        // biome-ignore lint/suspicious/noArrayIndexKey: An item is its place in the group.
                        key={i}
                        value={i}
                        data-part="item-trigger"
                        aria-label={name}
                        style={{ aspectRatio: thumbnailRatio }}
                        className={lightboxItemTriggerClass}
                        render={<Button variant="secondary" />}
                      />
                    ))}
                  </Part.Sidebar>
                </>
              )}
              <Part.Toolbar className={lightboxToolbarClass}>
                <Part.FitTrigger
                  data-part="fit-trigger"
                  aria-label="Fit to screen"
                  className="rounded-lg"
                  render={<Button variant="ghost" size="icon-sm" />}
                >
                  <Icon name="fit-screen" />
                </Part.FitTrigger>
                <Part.ZoomInTrigger
                  data-part="zoom-in-trigger"
                  aria-label="Zoom in"
                  className="rounded-lg"
                  render={<Button variant="ghost" size="icon-sm" />}
                >
                  <Icon name="zoom-in" />
                </Part.ZoomInTrigger>
                <Part.ZoomOutTrigger
                  data-part="zoom-out-trigger"
                  aria-label="Zoom out"
                  className="rounded-lg"
                  render={<Button variant="ghost" size="icon-sm" />}
                >
                  <Icon name="zoom-out" />
                </Part.ZoomOutTrigger>
              </Part.Toolbar>
              {sidebar && (
                <Part.SidebarTrigger
                  data-part="sidebar-trigger"
                  aria-label="Thumbnails"
                  className={cn(
                    lightboxSidebarTriggerClass,
                    !counter && "rtl:[&>svg]:-scale-x-100",
                  )}
                  render={
                    counter ? (
                      <Button variant="card" />
                    ) : (
                      <PanelButton variant="card" />
                    )
                  }
                >
                  {counter ? <Part.Count /> : undefined}
                </Part.SidebarTrigger>
              )}
              {!sidebar && counter && (
                <Part.Count className={lightboxCountClass} />
              )}
              <Part.CloseTrigger
                data-part="close-trigger"
                aria-label="Close"
                className={lightboxCloseTriggerClass}
                render={<Button variant="card" size="icon" />}
              >
                <Icon name="close" />
              </Part.CloseTrigger>
              {vertical ? (
                <Part.Nav className={lightboxNavClass}>
                  <Part.PrevTrigger
                    data-part="prev-trigger"
                    aria-label="Previous"
                    className="rounded-lg"
                    render={<Button variant="ghost" size="icon-sm" />}
                  >
                    <Icon name="chevron-up" />
                  </Part.PrevTrigger>
                  <Part.NextTrigger
                    data-part="next-trigger"
                    aria-label="Next"
                    className="rounded-lg"
                    render={<Button variant="ghost" size="icon-sm" />}
                  >
                    <Icon name="chevron-down" />
                  </Part.NextTrigger>
                </Part.Nav>
              ) : (
                <>
                  <Part.PrevTrigger
                    data-part="prev-trigger"
                    aria-label="Previous"
                    className={lightboxPrevTriggerClass}
                    render={<Button variant="card" size="icon" />}
                  >
                    <Icon name="chevron-left" />
                  </Part.PrevTrigger>
                  <Part.NextTrigger
                    data-part="next-trigger"
                    aria-label="Next"
                    className={lightboxNextTriggerClass}
                    render={<Button variant="card" size="icon" />}
                  >
                    <Icon name="chevron-right" />
                  </Part.NextTrigger>
                </>
              )}
            </DialogContent>
          </Dialog>
        </>
      ),
    },
  );
}

/** A button around the thing to enlarge. Its name is its image's alt text, or `aria-label`. */
function LightboxTrigger({
  className,
  ...props
}: ComponentProps<"button"> & {
  /** Keep this item's rounded corners when it is enlarged. Defaults to what the Lightbox says. */
  rounded?: boolean;
  /** Keep this item's border when it is enlarged. Defaults to what the Lightbox says. */
  bordered?: boolean;
  /** Space in pixels kept free around this item when it is enlarged. Defaults to what the Lightbox says. */
  margin?: number;
  /** Whether this item can be zoomed and panned. Defaults to what the Lightbox says. */
  zoom?: boolean;
}) {
  return (
    <Part.Trigger
      type="button"
      aria-haspopup="dialog"
      {...props}
      className={cn(lightboxTriggerClass, className)}
    />
  );
}

export { createLightboxController, Lightbox, LightboxTrigger };
