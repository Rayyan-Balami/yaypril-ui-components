/** What a trigger holds, and the copies of it the lightbox shows. */

/** An element of this lightbox by selector, skipping those of lightboxes nested inside it. */
export function own<T extends HTMLElement = HTMLElement>(
  root: HTMLElement,
  selector: string,
): T | undefined {
  return [...root.querySelectorAll<T>(selector)].find(
    (el) => el.parentElement?.closest('[data-slot="lightbox"]') === root,
  );
}

/** The element that gets enlarged: the trigger's content, not the button around it. */
export function contentOf(trigger: HTMLElement): HTMLElement {
  const child = trigger.firstElementChild as HTMLElement | null;
  if (!child) return trigger;
  // The frame of an Image also holds its placeholder and fallback.
  if (child.matches('[data-slot="image-frame"]'))
    return child.querySelector<HTMLElement>('[data-slot="image"]') ?? child;
  // A wrapper without a box of its own: what is inside it gets enlarged.
  return getComputedStyle(child).display === "contents"
    ? ((child.firstElementChild as HTMLElement | null) ?? trigger)
    : child;
}

/** What names an item: its trigger's aria-label, else the alt text of its image. */
export function labelOf(trigger: HTMLElement, fallback: string) {
  const el = contentOf(trigger);
  const img = el.matches("img")
    ? (el as HTMLImageElement)
    : el.querySelector("img");
  return trigger.getAttribute("aria-label") || img?.alt || fallback;
}

/** A copy for looking at: no ids to clash, nothing in it takes focus. */
export function copyOf(el: HTMLElement) {
  const copy = el.cloneNode(true) as HTMLElement;
  for (const node of [copy, ...copy.querySelectorAll("[id]")]) {
    node.removeAttribute("id");
  }
  for (const node of copy.querySelectorAll(
    "a, button, input, select, textarea",
  )) {
    node.setAttribute("tabindex", "-1");
  }
  for (const node of [
    copy,
    ...copy.querySelectorAll<HTMLElement>("img, video"),
  ]) {
    // A dragged image would start the browser's own drag-and-drop, which ends our drag.
    node.draggable = false;
    // Painted with the rest of the screen, so a new item never shows as an empty box first.
    if (node instanceof HTMLImageElement) node.decoding = "sync";
    // An Image fades in once its script sees it load. A copy has no script: show it at once.
    if (node.matches('[data-slot="image"]')) {
      const image = node as HTMLImageElement;
      const sync = () => {
        image.dataset.loadingStatus = image.naturalWidth ? "loaded" : "loading";
      };
      sync();
      image.addEventListener("load", sync);
    }
  }
  // An Image in a frame takes these from there.
  const { objectFit, objectPosition } = getComputedStyle(el);
  // Scaled up, a small corner radius or border would turn big and heavy. The enlarged content is clean.
  Object.assign(copy.style, {
    width: "100%",
    height: "100%",
    margin: "0",
    borderRadius: "0",
    border: "0",
    objectFit,
    objectPosition,
  });
  return copy;
}

/** Put a scaled-down copy of each item in its button of the sidebar. */
export function fillThumbnails(
  buttons: HTMLElement[],
  triggers: HTMLElement[],
) {
  // Read every size first, then write, so the page lays out once.
  const boxes = triggers.map((t) => contentOf(t).getBoundingClientRect());
  const { clientWidth, clientHeight } = buttons[0];
  buttons.forEach((thumb, i) => {
    const { width, height } = boxes[i];
    if (!(width && height)) return;
    const view = document.createElement("div");
    view.setAttribute("aria-hidden", "true");
    view.style.cssText =
      `position:absolute;left:50%;top:50%;width:${width}px;height:${height}px;pointer-events:none;` +
      `transform:translate(-50%,-50%) scale(${Math.min(clientWidth / width, clientHeight / height)})`;
    const copy = copyOf(contentOf(triggers[i]));
    // A thumbnail is a still: nothing in it plays or shows controls.
    for (const video of [copy, ...copy.querySelectorAll("video")]) {
      video.removeAttribute("autoplay");
      video.removeAttribute("controls");
    }
    view.append(copy);
    thumb.append(view);
  });
}
