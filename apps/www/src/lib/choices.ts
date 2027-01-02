/** What a reader chooses once, for every page. */
import { frameworks } from "./frameworks";

/** The package managers, and how each runs and installs a package. */
export const managers = [
  { id: "npm", run: "npx", install: "npm install" },
  { id: "pnpm", run: "pnpm dlx", install: "pnpm add" },
  { id: "yarn", run: "yarn dlx", install: "yarn add" },
  { id: "bun", run: "bunx", install: "bun add" },
] as const;

/** The commands that add a React component. */
export const commands = ["yaypril", "shadcn"] as const;

/**
 * Each choice and its options, the first until someone chooses. The chosen one is an attribute of
 * <html>, such as data-framework="react", and is kept in the browser under the same name. A select
 * or tabs with data-choice="framework" shows it and changes it: see Choices.astro.
 */
export const choices = {
  framework: frameworks.map(({ id }) => id),
  command: commands,
  "package-manager": managers.map(({ id }) => id),
};

/** The attributes of <html> before anyone has chosen. */
export const defaults = Object.fromEntries(
  Object.entries(choices).map(([name, [first]]) => [`data-${name}`, first]),
);
