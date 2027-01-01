import { useEffect, useState } from "react";
import { loadScript, type ScriptStatus } from "@/hooks/ui/use-script";

/** Loads a script from elsewhere, once, and says how far it is. */
export function useScript(src: string) {
  const [status, setStatus] = useState<ScriptStatus>("loading");
  useEffect(() => {
    let current = true;
    const set = (next: ScriptStatus) => {
      if (current) setStatus(next);
    };
    set("loading");
    loadScript(src).then(
      () => set("ready"),
      () => set("error"),
    );
    return () => {
      current = false;
    };
  }, [src]);
  return status;
}
