/** Put text on the clipboard. Gives false when the browser refuses, such as on a page without https. */
export async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Copy text, and know for a moment that it was copied. `copied` is always current; `onChange` runs
 * when it turns on, and when it turns off again. Call `stop` when what shows it is gone.
 */
export function useCopyToClipboard(
  onChange?: (copied: boolean) => void,
  {
    timeout = 2000,
  }: {
    /** How long `copied` stays true, in milliseconds. Defaults to 2000. */
    timeout?: number;
  } = {},
) {
  let copied = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const set = (value: boolean) => {
    if (copied === value) return;
    copied = value;
    onChange?.(value);
  };
  return {
    get copied() {
      return copied;
    },
    /** Copies the text. Gives false when the browser refused. */
    async copy(text: string) {
      if (!(await writeClipboard(text))) return false;
      clearTimeout(timer);
      set(true);
      timer = setTimeout(() => set(false), timeout);
      return true;
    },
    stop: () => clearTimeout(timer),
  };
}
