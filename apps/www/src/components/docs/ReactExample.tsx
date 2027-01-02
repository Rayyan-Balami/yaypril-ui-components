import { type ComponentType, lazy, Suspense } from "react";

/** Each is a file of its own, so a page loads only the ones it shows. */
const modules = import.meta.glob<Record<string, ComponentType>>(
  "../../demos/*/*.tsx",
);
const examples = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [
    path.slice("../../demos/".length, -".tsx".length),
    lazy(async () => ({ default: Object.values(await load())[0] })),
  ]),
);

/** A live React example in src/demos, by name: "button/Variants". */
export default function ReactExample({ name }: { name: string }) {
  const Example = examples[name];
  return (
    <Suspense>
      {/* Astro starts an example once a box of it is on the screen, and some have none of their own. */}
      <span className="absolute" />
      <Example />
    </Suspense>
  );
}
