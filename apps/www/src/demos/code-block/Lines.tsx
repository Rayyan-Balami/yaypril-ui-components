import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";

const page = `const { slug } = await params;
const post = await getPost(slug);

if (!post) notFound();`;

const change = `export function greet(name: string) {
  return "Hello " + name;
  return \`Hello, \${name.trim()}!\`;
}`;

export function CodeBlockLinesDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>app/blog/[slug]/page.tsx</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent
          code={page}
          lang="ts"
          lineNumbers
          startLine={12}
          highlight={[4]}
        />
      </CodeBlock>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>lib/greet.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent code={change} lang="ts" removed={[2]} added={[3]} />
      </CodeBlock>
    </div>
  );
}
