/** Reads the props of each component part from its code, so the API tables cannot drift from it. */
import { parse } from "@babel/parser";
import type { Kit } from "./registry";

/** One documented prop. */
type Prop = {
  name: string;
  type: string;
  required: boolean;
  default?: string;
  description: string;
};
/** The props of one part, and what else it accepts. */
type Part = { name: string; props: Prop[]; inherits: string[] };

/** Props that mean the same on every part: explained once, then only named. */
const COMMON: Record<string, string> = {
  for: "names the root when the part sits outside it",
  asChild: "binds the part to its first child",
  className: "adds or overrides classes",
  render: "draws the part as another element, such as a link",
  debug: "logs state changes to the console, in development builds",
};

const astro = import.meta.glob<string>(
  "../../../../packages/components/src/components/ui/*/*.astro",
  { eager: true, query: "?raw", import: "default" },
);
const tsx = import.meta.glob<string>(
  "../../../../packages/components/src/components/ui/*/index.tsx",
  { eager: true, query: "?raw", import: "default" },
);
/** UI SDK's own pages for React, which list the props its parts take. */
const sdkPages = import.meta.glob<string>(
  "../../../../packages/components/node_modules/@ui-sdk/react/docs/components/*.md",
  { eager: true, query: "?raw", import: "default" },
);
const scripts = import.meta.glob<string>(
  [
    "../../../../packages/components/src/components/ui/*/*.ts",
    "../../../../packages/components/src/lib/ui/*.ts",
  ],
  { eager: true, query: "?raw", import: "default" },
);

type Node = {
  type: string;
  start: number;
  end: number;
  // biome-ignore lint/suspicious/noExplicitAny: the parser's nodes are read by shape.
  [key: string]: any;
};

const program = (code: string): Node[] =>
  parse(code, {
    sourceType: "module",
    plugins: ["typescript", "jsx"],
    errorRecovery: true,
  }).program.body as unknown as Node[];

/** The declaration behind a statement, exported or not. */
const declaration = (node: Node): Node => node.declaration ?? node;

/** Named unions of strings, such as ButtonVariant, so tables list the values. */
const unions = new Map<string, string>();
for (const code of Object.values(scripts))
  for (const node of program(code).map(declaration)) {
    if (node.type !== "TSTypeAliasDeclaration") continue;
    const type = node.typeAnnotation as Node;
    if (type.type !== "TSUnionType") continue;
    if (!type.types.every((t: Node) => t.type === "TSLiteralType")) continue;
    unions.set(
      node.id.name,
      type.types.map((t: Node) => code.slice(t.start, t.end)).join(" | "),
    );
  }

const clean = (text: string) =>
  text
    .replace(/\s+/g, " ")
    .replace(/^\| /, "")
    // Written so only for the suggestions of an editor.
    .replace("(string & {})", "string")
    .trim();

/** What the comment above a prop says. */
const comment = (comments?: Node[]) =>
  clean(
    (comments?.at(-1)?.value ?? "").replace(/^\*/, "").replace(/\n\s*\*/g, " "),
  );

/** "PanelButton" to "panel-button". */
const kebab = (name: string) =>
  name.replace(/(?!^)([A-Z])/g, "-$1").toLowerCase();

/** "HTMLAttributes<"a">" and the like, in words. */
function inherited(type: string) {
  const tag = type.match(/HTMLAttributes<"(\w+)">/)?.[1];
  if (tag) return `native <${tag}> attributes`;
  const component = type.match(/ComponentProps<typeof (\w+)>/)?.[1];
  return component ? `${component} props` : clean(type);
}

function read(path: string, source: string): Part {
  const name = path.split("/").at(-1)?.replace(".astro", "") ?? "";
  const front = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const body = program(front);
  const slice = (node: Node) => front.slice(node.start, node.end);
  const local = new Map<string, Node>();
  for (const node of body.map(declaration))
    if (node.type === "TSTypeAliasDeclaration")
      local.set(node.id.name, node.typeAnnotation);

  const props = new Map<string, Prop>();
  const inherits: string[] = [];
  const visit = (type: Node) => {
    switch (type.type) {
      case "TSIntersectionType":
      case "TSUnionType":
        for (const part of type.types) visit(part);
        return;
      case "TSParenthesizedType":
        return visit(type.typeAnnotation);
      case "TSTypeReference": {
        const ref = type.typeName.name as string;
        const known = local.get(ref);
        if (known) return visit(known);
        inherits.push(inherited(slice(type)));
        return;
      }
      case "TSTypeLiteral":
        for (const member of type.members as Node[]) {
          if (member.type !== "TSPropertySignature")
            throw new Error(`${path}: cannot document ${slice(member)}`);
          const key = member.key.name ?? member.key.value;
          const annotation = member.typeAnnotation.typeAnnotation as Node;
          const written = clean(slice(annotation));
          props.set(key, {
            name: key,
            type: unions.get(written) ?? written,
            required: !member.optional,
            description: comment(member.leadingComments),
          });
        }
        return;
      default:
        throw new Error(`${path}: cannot read Props of kind ${type.type}`);
    }
  };
  const declared = local.get("Props");
  if (declared) visit(declared);

  // Defaults come from `const { size = "sm" } = Astro.props`.
  for (const node of body)
    if (node.type === "VariableDeclaration")
      for (const { id, init } of node.declarations) {
        if (id.type !== "ObjectPattern" || !init) continue;
        if (slice(init) !== "Astro.props") continue;
        for (const property of id.properties as Node[]) {
          const prop = props.get(property.key?.name ?? property.key?.value);
          if (prop && property.value?.type === "AssignmentPattern")
            prop.default = clean(slice(property.value.right));
        }
      }

  for (const key of Object.keys(COMMON))
    if (props.delete(key)) inherits.push(key);

  return { name, props: [...props.values()], inherits: [...new Set(inherits)] };
}

/** The props UI SDK's page lists for one of its parts. */
function sdkProps(entry: string, part: string): Prop[] {
  const page = Object.entries(sdkPages).find(([path]) =>
    path.endsWith(`/${entry}.md`),
  )?.[1];
  if (!page) throw new Error(`UI SDK has no page for "${entry}"`);
  const section =
    page
      .split("\n## API Reference\n")[1]
      ?.split(/\n## /)[0]
      .split(`\n### ${part}\n`)[1]
      ?.split(/\n##/)[0] ?? "";
  return [...section.matchAll(/^- `([\w-]+)(\??)` \(`(.+?)`\): (.+)$/gm)].map(
    ([, name, optional, type, text]) => ({
      name,
      type: type.replace(/^\((\(.*)\)$/, "$1"),
      required: !optional,
      description: text
        .replace(/ On web components,[^.]*\./g, "")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1"),
    }),
  );
}

/** The parts a component's React file exports, each with its own props and those of UI SDK. */
function readReact(component: string, source: string): Part[] {
  const body = program(source);
  const slice = (node: Node) => source.slice(node.start, node.end);
  /** A name in the file, to the UI SDK part it stands for. */
  const sdkParts = new Map<string, [entry: string, part: string]>();
  const functions = new Map<string, Node>();
  const types = new Map<string, Node>();
  const exported: string[] = [];
  for (const node of body) {
    const entry = node.source?.value.match(/^@ui-sdk\/react\/([\w-]+)$/)?.[1];
    for (const { imported, exported: out, local } of node.specifiers ?? []) {
      const name = (out ?? local).name as string;
      if (entry) sdkParts.set(name, [entry, (imported ?? local).name]);
      if (out && /^[A-Z]/.test(name)) exported.push(name);
    }
    if (node.type === "FunctionDeclaration") functions.set(node.id.name, node);
    if (node.type === "TSTypeAliasDeclaration")
      types.set(node.id.name, node.typeAnnotation);
  }

  const partOf = (name: string): Part => {
    const props = new Map<string, Prop>();
    const inherits = new Set<string>();
    const add = (prop: Prop) => {
      if (prop.name in COMMON) inherits.add(prop.name);
      else if (prop.name !== "children") props.set(prop.name, prop);
    };
    const fromSdk = (id: string) => {
      const known = sdkParts.get(id);
      if (!known) return false;
      for (const prop of sdkProps(...known)) add(prop);
      inherits.add("className").add("render");
      return true;
    };
    const names = (type: Node): string[] =>
      (type.type === "TSUnionType" ? type.types : [type]).map(
        (each: Node) => each.literal.value,
      );
    /** Adds what a type holds. `keep` picks from it, as Pick and Omit do. */
    const visit = (type: Node, keep = (_: string) => true) => {
      // Of a union, one is enough, so all of them are listed.
      if (type.type === "TSIntersectionType" || type.type === "TSUnionType") {
        for (const each of type.types) visit(each, keep);
        return;
      }
      if (type.type === "TSTypeLiteral") {
        for (const member of type.members as Node[]) {
          const { key, optional, typeAnnotation, leadingComments } = member;
          const written = clean(slice(typeAnnotation.typeAnnotation));
          add({
            name: key.name ?? key.value,
            type: unions.get(written) ?? written,
            required: !optional,
            description: comment(leadingComments),
          });
        }
        return;
      }
      const ref = type.typeName?.name;
      const args: Node[] = type.typeArguments?.params ?? [];
      if (ref === "Pick" || ref === "Omit") {
        const listed = names(args[1]);
        return visit(
          args[0],
          (prop) => listed.includes(prop) === (ref === "Pick"),
        );
      }
      if (ref === "ComponentProps") {
        const [of] = args;
        if (of.type === "TSLiteralType") {
          inherits.add(`native <${of.literal.value}> attributes`);
          inherits.add("className");
          return;
        }
        const id = of.exprName.name as string;
        const before = new Set(props.keys());
        if (!fromSdk(id)) {
          // Another component: a few picked props are listed, and all of them only named.
          const file = Object.entries(tsx).find(([path]) =>
            path.endsWith(`/ui/${kebab(id)}/index.tsx`),
          );
          const own = functions.has(id)
            ? partOf(id)
            : file && !keep("className")
              ? readReact(kebab(id), file[1]).find((part) => part.name === id)
              : undefined;
          if (!own) {
            inherits.add(`${id} props`);
            return;
          }
          for (const prop of own.props) props.set(prop.name, prop);
        }
        for (const key of [...props.keys()])
          if (!before.has(key) && !keep(key)) props.delete(key);
        return;
      }
      const known = types.get(ref);
      if (!known)
        throw new Error(`${component}: cannot read props of ${slice(type)}`);
      visit(known, keep);
    };

    const [param] = functions.get(name)?.params ?? [];
    if (!functions.has(name)) fromSdk(name);
    else if (param) visit(param.typeAnnotation.typeAnnotation);
    for (const { key, value } of param?.properties ?? []) {
      const prop = props.get(key?.name ?? key?.value);
      if (prop && value.type === "AssignmentPattern")
        prop.default = clean(slice(value.right));
    }
    return { name, props: [...props.values()], inherits: [...inherits] };
  };
  return exported
    .filter((name) => functions.has(name) || sdkParts.has(name))
    .map(partOf);
}

/** One sentence for the common props that these parts take. */
export function note(found: Part[]) {
  const used = Object.entries(COMMON).filter(([key]) =>
    found.some((part) => part.inherits.includes(key)),
  );
  return [
    used.length &&
      `Shared by many parts: ${used.map(([key, text]) => `\`${key}\` ${text}`).join("; ")}.`,
    // Only React has these.
    found.some((part) =>
      part.props.some(({ type }) => type.includes("details:")),
    ) &&
      "A callback gets the new value, then `details`: `details.reason` says why it changed, and `details.cancel()` refuses it when the change is still to come.",
  ]
    .filter(Boolean)
    .join(" ");
}

/** Every part of a component, the root first. */
export function parts(component: string, kit: Kit = "astro"): Part[] {
  const root = component.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
  const found = Object.entries(kit === "react" ? tsx : astro)
    .filter(([path]) => path.includes(`/ui/${component}/`))
    .flatMap(([path, source]) =>
      kit === "react" ? readReact(component, source) : read(path, source),
    )
    .sort(
      (a, b) =>
        Number(b.name === root) - Number(a.name === root) ||
        a.name.localeCompare(b.name),
    );
  if (!found.length) throw new Error(`No component "${component}"`);
  return found;
}
