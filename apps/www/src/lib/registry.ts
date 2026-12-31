import { items as reactItems } from "../../../../registry/react/index.json";

/** One item of the generated registry. */
export type Item = {
  name: string;
  registryDependencies: string[];
  dependencies: Record<string, string>;
  files: { path: string; content: string }[];
};

/** The frameworks with files of their own. The registry has a set for each. */
export type Kit = "astro" | "react";

const byName = (files: Record<string, Item>) =>
  new Map(Object.values(files).map((item) => [item.name, item]));

/** Every item, by name, for each framework. */
export const kits: Record<Kit, Map<string, Item>> = {
  astro: byName(
    import.meta.glob<Item>(
      ["../../../../registry/*.json", "!../../../../registry/index.json"],
      { eager: true, import: "default" },
    ),
  ),
  react: byName(
    import.meta.glob<Item>(
      [
        "../../../../registry/react/*.json",
        "!../../../../registry/react/index.json",
      ],
      { eager: true, import: "default" },
    ),
  ),
};

/** The components with a React version, which the command copies as one file. */
export const reactReady = reactItems.flatMap(({ name, title }) =>
  title ? [{ name, title }] : [],
);

/** Whether a component has files for a framework. For any other, an agent rebuilds it. */
export const hasFiles = (name: string, framework: string): framework is Kit =>
  framework in kits && kits[framework as Kit].has(name);

/** A registry item by name. Fails the build for a name that does not exist. */
export function item(name: string, kit: Kit = "astro"): Item {
  const found = kits[kit].get(name);
  if (!found)
    throw new Error(`No registry item "${name}". Run "pnpm registry".`);
  return found;
}

/** The items a component needs, directly or through another. */
export function needs(name: string, kit?: Kit): string[] {
  const seen = new Set<string>();
  const visit = (at: string) => {
    for (const next of item(at, kit).registryDependencies)
      if (!seen.has(next)) {
        seen.add(next);
        visit(next);
      }
  };
  visit(name);
  return [...seen].sort();
}

/** A component after everything it needs, so each file's imports already exist. */
export const chain = (name: string, kit?: Kit) => [...needs(name, kit), name];

/** The packages a component and everything it needs bring in, each with its version. */
export const packages = (name: string, kit?: Kit) =>
  Object.entries(
    Object.assign(
      {},
      ...chain(name, kit).map((n) => item(n, kit).dependencies),
    ),
  ).map(([pkg, version]) => `${pkg}@${version}`);

/** A UI SDK package, at the version the components are built with. */
export const sdk = (name: string) =>
  `@ui-sdk/${name}@${item("theme").dependencies["@ui-sdk/core"]}`;
