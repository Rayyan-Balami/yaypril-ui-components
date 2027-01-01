import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Icon } from "@/components/ui/icon";

const error = [
  'Cannot find module "@/components/ui/button"',
  "    at app/page.tsx:1:24",
];

export function CodeBlockDestructiveDemo() {
  return (
    <CodeBlock variant="destructive" className="w-full max-w-md">
      <CodeBlockHeader>
        <CodeBlockTitle icon={<Icon name="warning" />}>
          Build failed
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={error.join("\n")} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap>
        {error.map((line) => (
          <CodeBlockLine key={line}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
