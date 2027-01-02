/** How long it is kept, in seconds: a week. */
const AGE = 60 * 60 * 24 * 7;

/** Remembers whether the sidebar is open, where the server can read it. */
export function saveOpen(name: string, open: boolean) {
  // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is not in every browser.
  document.cookie = `${name}=${open}; path=/; max-age=${AGE}`;
}
