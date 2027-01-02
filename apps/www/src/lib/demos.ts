/** The live examples in src/demos, by name: "button/Variants". */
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

/** The source an example is written in. Fails the build for a name that does not exist. */
export function astroSource(name: string) {
  const source = sources[`../demos/${name}.astro`];
  if (!source) throw new Error(`No demo "${name}"`);
  return source;
}

/** The same example for React. */
export function reactSource(name: string) {
  const source = sources[`../demos/${name}.tsx`];
  if (!source) throw new Error(`No React version of demo "${name}"`);
  return source;
}

/** The Astro component of an example. */
export const astroExample = async (name: string) =>
  (await components[`../demos/${name}.astro`]()).default;
