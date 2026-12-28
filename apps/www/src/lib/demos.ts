/** The live examples in src/demos, by name: "button/Variants". */
const components = import.meta.glob<{ default: (props: object) => unknown }>(
  "../demos/*/*.astro",
);
const sources = import.meta.glob<string>("../demos/*/*.astro", {
  eager: true,
  query: "?raw",
  import: "default",
});

/** The source an example is written in. Fails the build for a name that does not exist. */
export function demoSource(name: string) {
  const source = sources[`../demos/${name}.astro`];
  if (!source) throw new Error(`No demo "${name}"`);
  return source;
}

/** An example, and its source. */
export async function demo(name: string) {
  const source = demoSource(name);
  const { default: Example } = await components[`../demos/${name}.astro`]();
  return { Example, source };
}
