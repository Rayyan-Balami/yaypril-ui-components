/** The live examples in src/demos, by name: "button/Variants". */
import { hasFiles, reactReady } from "./registry";

const components = import.meta.glob<{ default: (props: object) => unknown }>(
  "../demos/*/*.astro",
);
const sources = import.meta.glob<string>("../demos/*/*.{astro,tsx}", {
  eager: true,
  query: "?raw",
  import: "default",
});

/** The ones named "Mobile…", shown in a frame as narrow as a phone, each as a page of its own. */
export const PHONE_DEMOS = Object.keys(components)
  .map((path) => path.slice("../demos/".length, -".astro".length))
  .filter((name) => name.includes("/Mobile"));

/** The component an example belongs to. */
const owner = (name: string) => name.split("/")[0];

/** The source an example is written in. Fails the build for a name that does not exist. */
export function demoSource(name: string) {
  const source = sources[`../demos/${name}.astro`];
  if (!source) throw new Error(`No demo "${name}"`);
  return source;
}

/**
 * The same example for React, if its component is ready there. One that shows a component that is
 * not has no code yet, and gives the names of those.
 */
export function reactDemo(name: string) {
  if (!hasFiles(owner(name), "react")) return undefined;
  const source = sources[`../demos/${name}.tsx`];
  if (source) return { source };
  const used = demoSource(name).matchAll(/"@\/components\/ui\/([\w-]+)\//g);
  const missing = [...new Set([...used].map(([, each]) => each))].filter(
    (each) => !reactReady.some((ready) => ready.name === each),
  );
  if (!missing.length) throw new Error(`No React version of demo "${name}"`);
  return { missing };
}

/** An example, and its source for each framework that has one. */
export async function demo(name: string) {
  const { default: Example } = await components[`../demos/${name}.astro`]();
  return { Example, source: demoSource(name), react: reactDemo(name) };
}
