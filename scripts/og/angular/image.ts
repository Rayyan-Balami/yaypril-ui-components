import { afterNextRender, Directive, ElementRef, inject, signal } from "@angular/core";

@Directive({
  selector: "img[appImage]",
  host: {
    "data-slot": "image",
    "[attr.data-loaded]": "loaded() || null",
    "(load)": "read()",
    "(error)": "read()",
    class:
      "opacity-0 transition-opacity duration-(--duration-fade) data-loaded:opacity-100 motion-reduce:transition-none",
  },
})
export class Image {
  private readonly img =
    inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;
  protected readonly loaded = signal(false);

  constructor() {
    // A cached image has loaded by then.
    afterNextRender(() => this.read());
  }

  protected read() {
    this.loaded.set(this.img.complete && this.img.naturalWidth > 0);
  }
}
