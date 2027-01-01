"use client";

import { announce } from "@ui-sdk/core";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { type Theme, themeScript } from "./script";
import { themeToggleIconClass } from "./variants";

/** In the order a click goes through them. */
const themes: Theme[] = ["system", "dark", "light"];

/** Chooses a theme, and remembers it. `ThemeToggleScript` applies it. */
function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Blocked: the choice is not remembered.
  }
  dispatchEvent(new Event("theme-change"));
}

/** Put this in the `head`. It runs before the page is painted, so a dark page never flashes light. */
function ThemeToggleScript({
  defaultTheme = "system",
}: {
  /** The theme until the person chooses one. Defaults to "system". */
  defaultTheme?: Theme;
}) {
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: our own text, which has to run before the first paint
    <script dangerouslySetInnerHTML={{ __html: themeScript(defaultTheme) }} />
  );
}

/** A button that goes from one theme to the next with every click. */
function ThemeToggle({
  variant = "outline",
  size = "icon",
  onClick,
  ...props
}: Omit<ComponentProps<typeof Button>, "children">) {
  return (
    <Button
      data-slot="theme-toggle"
      aria-label="Toggle theme"
      {...props}
      variant={variant}
      size={size}
      onClick={(event, details) => {
        const now = document.documentElement.dataset.theme as Theme;
        const next = themes[(themes.indexOf(now) + 1) % themes.length];
        setTheme(next);
        // The name of the button stays the same, and system can look like the one before it.
        announce(`Theme: ${next}`);
        return onClick?.(event, details);
      }}
    >
      <Icon name="monitor" className={themeToggleIconClass.monitor} />
      <Icon name="moon" className={themeToggleIconClass.moon} />
      <Icon name="sun" className={themeToggleIconClass.sun} />
    </Button>
  );
}

export { setTheme, type Theme, ThemeToggle, ThemeToggleScript };
