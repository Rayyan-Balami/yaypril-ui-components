import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/ui/tabs";

const files = [
  {
    name: "page.tsx",
    path: "app/page.tsx",
    lang: "tsx",
    code: `import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button>Read the docs</Button>;
}`,
  },
  {
    name: "globals.css",
    path: "app/globals.css",
    lang: "css",
    code: `:root {
  --radius: 0.8rem;
  --primary: oklch(0.55 0.2 260);
}`,
  },
  {
    name: ".env",
    path: ".env",
    lang: "bash",
    code: "API_KEY=your-key",
  },
] as const;

export function CodeBlockTabsDemo() {
  return (
    <Tabs defaultValue={files[0].name} className="w-full max-w-md">
      <TabsList aria-label="Files">
        {files.map(({ name }) => (
          <TabsTab key={name} value={name}>
            {name}
          </TabsTab>
        ))}
        <TabsIndicator />
      </TabsList>
      {files.map(({ name, path, lang, code }) => (
        <TabsPanel key={name} value={name}>
          <CodeBlock>
            <CodeBlockHeader>
              <CodeBlockTitle>{path}</CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton label={`Copy ${name}`} />
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent code={code} lang={lang} lineNumbers />
          </CodeBlock>
        </TabsPanel>
      ))}
    </Tabs>
  );
}
