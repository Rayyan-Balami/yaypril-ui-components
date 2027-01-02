/** A person's choice. "system" follows their device. */
export type Theme = "system" | "dark" | "light";

/** In the order a click goes through them. */
export const themes: Theme[] = ["system", "dark", "light"];

/** The script for the head of the page: it puts the theme on the html element before the page is painted, and again with every choice. */
export const themeScript = (defaultTheme: Theme) => `(() => {
  const root = document.documentElement;
  // For ThemeToggle, which starts from it.
  root.dataset.defaultTheme = "${defaultTheme}";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let theme;
    try {
      theme = localStorage.getItem("theme") ?? "${defaultTheme}";
    } catch {
      // Storage is blocked: a choice lasts as long as the page, on the element.
      theme = root.dataset.theme ?? "${defaultTheme}";
    }
    // The choice itself, for the icon of ThemeToggle.
    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark" || (theme !== "light" && system.matches));
  };
  system.addEventListener("change", apply);
  // Another tab chose a theme.
  addEventListener("storage", apply);
  // ThemeToggle chose one in this tab.
  addEventListener("theme-change", apply);
  apply();
})();`;
