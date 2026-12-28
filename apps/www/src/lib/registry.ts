/** One item of the generated registry. */
export type Item = {
  name: string;
  registryDependencies: string[];
  dependencies: Record<string, string>;
  files: { path: string; content: string }[];
};

const files = import.meta.glob<Item>(
  ["../../../../registry/*.json", "!../../../../registry/index.json"],
  { eager: true, import: "default" },
);

/** Every item, by name. */
export const items = Object.values(files);

/** A registry item by name. Fails the build for a name that does not exist. */
export function item(name: string): Item {
  const found = files[`../../../../registry/${name}.json`];
  if (!found) throw new Error(`No registry item "${name}"`);
  return found;
}

/** The items a component needs, directly or through another. */
export function needs(name: string, seen = new Set<string>()): string[] {
  for (const next of item(name).registryDependencies)
    if (!seen.has(next)) {
      seen.add(next);
      needs(next, seen);
    }
  return [...seen].sort();
}

/** A component after everything it needs, so each file's imports already exist. */
export const chain = (name: string) => [...needs(name), name];

/** The packages a component and everything it needs bring in. */
export function packages(name: string): Record<string, string> {
  return Object.assign({}, ...chain(name).map((n) => item(n).dependencies));
}
