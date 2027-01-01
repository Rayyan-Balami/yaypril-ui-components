const scripts = new Map<string, Promise<void>>();

/**
 * Adds a script to the page once, however often it is asked for. It rejects when the script cannot
 * be loaded, and a later call tries again.
 */
export function loadScript(src: string) {
  let loading = scripts.get(src);
  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        scripts.delete(src);
        reject(new Error(`Could not load ${src}`));
      };
      document.head.append(script);
    });
    scripts.set(src, loading);
  }
  return loading;
}

/** How far a script is. */
export type ScriptStatus = "loading" | "ready" | "error";

/**
 * Load a script from elsewhere when it is needed. `status` is always current; `onChange` runs
 * when it is ready or has failed. Call `stop` when nothing waits for it.
 */
export function useScript(
  src: string,
  onChange?: (status: ScriptStatus) => void,
) {
  let status: ScriptStatus = "loading";
  let stopped = false;
  const set = (next: ScriptStatus) => {
    status = next;
    if (!stopped) onChange?.(next);
  };
  loadScript(src).then(
    () => set("ready"),
    () => set("error"),
  );
  return {
    get status() {
      return status;
    },
    stop: () => {
      stopped = true;
    },
  };
}
