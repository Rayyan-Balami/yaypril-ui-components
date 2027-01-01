/** Where the project lives. This package ships on its own, so it cannot read the site's site.ts. */

/** Where components come from unless --registry says otherwise. */
export const DEFAULT_REGISTRY =
  "https://raw.githubusercontent.com/Rayyan-Balami/yaypril-ui-components/main/registry";
/** The same React components and hooks, as shadcn's command reads them. */
export const SHADCN = "https://ui.yaypril.com/r";
/** Every component has a page here. */
export const DOCS = "https://ui.yaypril.com/docs/components";
/** What is not as in shadcn/ui, for agents that know that one. */
export const DIFFERENCES = "https://ui.yaypril.com/docs/shadcn-ui.md";
/** The same prompts on their own, as `<framework>/<component>.md`. */
export const PROMPTS = "https://ui.yaypril.com/docs/prompts";
/** Every page of the docs, as a list for coding agents. */
export const INDEX = "https://ui.yaypril.com/llms.txt";
