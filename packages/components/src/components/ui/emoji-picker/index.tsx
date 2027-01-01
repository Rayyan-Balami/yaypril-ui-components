"use client";

import { mergeProps } from "@ui-sdk/react/primitive";
import type { Picker } from "emoji-picker-element";
import type {
  EmojiClickEventDetail,
  I18n,
  SkinTone,
} from "emoji-picker-element/shared";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import { dress } from "./look";
import { emojiPickerClass, emojiPickerElementClass } from "./variants";

/** The English emoji, from your own site. The bundler puts the file beside the code. */
const english = () =>
  new URL("emoji-picker-element-data/en/emojibase/data.json", import.meta.url)
    .href;

/** Every emoji, by group, to search and pick from. It loads the first time it is seen, so one that stays closed costs nothing. */
function EmojiPicker({
  onEmojiClick,
  onSkinToneChange,
  locale,
  dataSource,
  i18n,
  skinToneEmoji,
  autoFocus = false,
  className,
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  /** Called with the emoji that is picked. `unicode` is the emoji itself, in the chosen skin tone. */
  onEmojiClick?: (detail: EmojiClickEventDetail) => void;
  /** Called with another skin tone, from 0 (none) to 5 (dark). */
  onSkinToneChange?: (skinTone: SkinTone) => void;
  /** The language of `dataSource`. Defaults to "en". */
  locale?: string;
  /** URL of the emoji and their names. Defaults to the English ones, from your own site. */
  dataSource?: string;
  /** The words of the picker itself in that language, from `emoji-picker-element/i18n`. */
  i18n?: I18n;
  /** The emoji on the button that picks a skin tone. Defaults to a hand. */
  skinToneEmoji?: string;
  /** Moves the focus to the search field once it has loaded. */
  autoFocus?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLSpanElement>(null);
  const [picker, setPicker] = useState<Picker>();

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    let made: Picker | undefined;
    let gone = false;
    const load = async () => {
      const { Picker } = await import("emoji-picker-element");
      if (gone) return;
      const options = {
        dataSource: dataSource ?? english(),
        locale,
        i18n,
        skinToneEmoji,
      };
      // It has defaults of its own, which undefined would replace.
      made = new Picker(
        Object.fromEntries(
          Object.entries(options).filter(([, value]) => value !== undefined),
        ),
      );
      made.className = emojiPickerElementClass;
      element.append(made);
      const icon = close.current?.firstElementChild?.cloneNode(true);
      if (made.shadowRoot && icon) dress(made.shadowRoot, icon as Element);
      if (autoFocus) made.shadowRoot?.querySelector("input")?.focus();
      setPicker(made);
    };
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      seen.disconnect();
      void load();
    });
    seen.observe(element);
    return () => {
      gone = true;
      seen.disconnect();
      made?.remove();
    };
  }, [dataSource, locale, i18n, skinToneEmoji, autoFocus]);

  useEffect(() => {
    if (!picker) return;
    const listeners = new AbortController();
    const { signal } = listeners;
    picker.addEventListener(
      "emoji-click",
      (event) => onEmojiClick?.(event.detail),
      { signal },
    );
    picker.addEventListener(
      "skin-tone-change",
      (event) => onSkinToneChange?.(event.detail.skinTone),
      { signal },
    );
    return () => listeners.abort();
  }, [picker, onEmojiClick, onSkinToneChange]);

  return (
    <div
      data-slot="emoji-picker"
      className={cn(emojiPickerClass, className)}
      {...mergeProps({ ref: box }, props)}
    >
      {/* Closes the skin tones. The picker gets a copy. */}
      <span ref={close} hidden>
        <Icon name="chevron-right" />
      </span>
    </div>
  );
}

export { EmojiPicker };
