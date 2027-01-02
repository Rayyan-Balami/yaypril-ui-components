import { announce, definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";
import { useCopyToClipboard } from "@/hooks/ui/use-copy-to-clipboard";
import { flag } from "@/lib/ui/utils";

type CopyButtonOptions = {
  /** What is copied. */
  text?: string;
  /** Fired as `copy` once the text is on the clipboard. */
  onCopy?: (text: string) => void;
};

/** A button that copies `text`, and shows `data-copied` for a moment. */
const copyButton = definePrimitive({
  name: "copy-button",
  options: { text: "string", onCopy: "callback" },
  state: (_options: CopyButtonOptions) => ({ copied: false }),
  api: (context) => {
    const clipboard = useCopyToClipboard((copied) =>
      context.store.set({ copied }),
    );
    context.onDestroy(clipboard.stop);
    return {
      async copy() {
        const { text = "", onCopy } = context.options();
        // Refused, it says nothing rather than claim a copy.
        if (!(await clipboard.copy(text))) return;
        announce("Copied");
        onCopy?.(text);
      },
    };
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ "data-copied": flag(state.copied) }),
      // The root has no box of its own: the click comes from the button inside.
      on: { click: (_event, { api }) => api.copy() },
    }),
  }),
});

createParts(copyButton, { root: "yp-copy-button" });
