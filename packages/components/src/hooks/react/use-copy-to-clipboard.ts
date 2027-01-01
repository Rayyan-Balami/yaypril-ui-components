import { useCallback, useEffect, useRef, useState } from "react";
import { writeClipboard } from "@/hooks/ui/use-copy-to-clipboard";

/** Copy text, and know for a moment that it was copied. */
export function useCopyToClipboard({
  timeout = 2000,
}: {
  /** How long `copied` stays true, in milliseconds. Defaults to 2000. */
  timeout?: number;
} = {}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  /** Copies the text. Gives false when the browser refused. */
  const copy = useCallback(
    async (text: string) => {
      if (!(await writeClipboard(text))) return false;
      clearTimeout(timer.current);
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), timeout);
      return true;
    },
    [timeout],
  );
  return { copied, copy };
}
