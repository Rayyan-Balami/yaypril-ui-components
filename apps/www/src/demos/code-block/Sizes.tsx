import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Icon } from "@/components/ui/icon";

const command = "npx yaypril add code-block";

export function CodeBlockSizesDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {(["default", "sm"] as const).map((size) => (
        <CodeBlock key={size} size={size}>
          <CodeBlockHeader>
            <CodeBlockTitle icon={<Icon name="terminal" />}>
              Terminal
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent code={command} lang="bash" />
        </CodeBlock>
      ))}
    </div>
  );
}
