import { items as reactItems } from "../../../../registry/react/index.json";

/** One item of the generated registry. */
export type Item = {
  name: string;
  registryDependencies: string[];
  dependencies: Record<string, string>;
  files: { path: string; content: string }[];
};

/** Every item. */
export const items = Object.values(
  import.meta.glob<Item>(
    ["../../../../registry/*.json", "!../../../../registry/index.json"],
    { eager: true, import: "default" },
  ),
);
/** The components with a React version, which the command copies as one file. */
export const reactReady = reactItems.flatMap(({ name, title }) =>
  title ? [{ name, title }] : [],
);
const byName = new Map(items.map((item) => [item.name, item]));

/** A registry item by name. Fails the build for a name that does not exist. */
export function item(name: string): Item {
  const found = byName.get(name);
  if (!found)
    throw new Error(`No registry item "${name}". Run "pnpm registry".`);
  return found;
}

/** The items a component needs, directly or through another. */
export function needs(name: string): string[] {
  const seen = new Set<string>();
  const visit = (at: string) => {
    for (const next of item(at).registryDependencies)
      if (!seen.has(next)) {
        seen.add(next);
        visit(next);
      }
  };
  visit(name);
  return [...seen].sort();
}

/** A component after everything it needs, so each file's imports already exist. */
export const chain = (name: string) => [...needs(name), name];

/** The packages a component and everything it needs bring in, each with its version. */
export const packages = (name: string) =>
  Object.entries(
    Object.assign({}, ...chain(name).map((n) => item(n).dependencies)),
  ).map(([pkg, version]) => `${pkg}@${version}`);

/** A UI SDK package, at the version the components are built with. */
export const sdk = (name: string) =>
  `@ui-sdk/${name}@${item("theme").dependencies["@ui-sdk/core"]}`;
