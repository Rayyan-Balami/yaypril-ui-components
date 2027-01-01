import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockExpand,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";

const code = `export type Trek = { name: string; days: number; height: number };

const treks: Trek[] = [
  { name: "Everest Base Camp", days: 12, height: 5364 },
  { name: "Annapurna Circuit", days: 16, height: 5416 },
  { name: "Langtang Valley", days: 7, height: 4984 },
];

/** The treks that fit in a holiday, the highest first. */
export function fits(days: number) {
  return treks
    .filter((trek) => trek.days <= days)
    .sort((a, b) => b.height - a.height);
}

/** One line for a list, such as "Langtang Valley, 7 days". */
export function label({ name, days }: Trek) {
  return \`\${name}, \${days} days\`;
}`;

export function CodeBlockExpandDemo() {
  return (
    <CodeBlock className="w-full max-w-md">
      <CodeBlockHeader>
        <CodeBlockTitle>lib/treks.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent code={code} lang="ts" lineNumbers collapsible />
      <CodeBlockFooter>
        <CodeBlockExpand />
      </CodeBlockFooter>
    </CodeBlock>
  );
}
