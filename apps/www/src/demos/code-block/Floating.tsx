import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
} from "@/components/ui/code-block";

const output = `$ npx yaypril add dialog
  added    components/ui/button.tsx
  added    components/ui/dialog.tsx
  kept     lib/utils.ts`;

export function CodeBlockFloatingDemo() {
  return (
    <CodeBlock className="w-full max-w-md">
      <CodeBlockContent code={output} lang="text" />
      <CodeBlockActions>
        <CodeBlockCopyButton />
      </CodeBlockActions>
    </CodeBlock>
  );
}
