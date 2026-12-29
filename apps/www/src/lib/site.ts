/**
 * Everything that names the project. The logo is assets/logo.svg. It is
 * alive in components/site/Mascot.astro, and in the tab as public/favicon.svg.
 * After a change here or there, `pnpm og` redraws the link preview pictures.
 */
export const NAME = "yaypril/ui";
/** The line under the name. */
export const TAGLINE = "Let your agent build the UI components.";
export const SITE_URL = "https://ui.yaypril.com";
export const EMAIL = "hello@rayyanbalami.com.np";
/** The command, as run with npx. */
export const CLI = "yaypril@latest";

/** Where the project lives on GitHub. The command ships on its own, so it has its own links.mjs. */
const REPO_NAME = "Rayyan-Balami/yaypril-ui-components";
export const REPO = `https://github.com/${REPO_NAME}`;
/** The registry's files as raw JSON, for agents. */
export const RAW_REGISTRY = `https://raw.githubusercontent.com/${REPO_NAME}/main/registry`;
