"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Icon } from "@/components/ui/icon";

const code = `export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? "";

  const answer = await fetch("https://api.example.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, limit: 10 }),
  });

  return Response.json(await answer.json());
}`;

export function CodeBlockDemo() {
  const [wrap, setWrap] = useState(false);

  return (
    <CodeBlock className="w-full max-w-lg">
      <CodeBlockHeader>
        <CodeBlockTitle icon={<Icon name="file" />}>
          app/search/route.ts
        </CodeBlockTitle>
        <CodeBlockActions>
          <Button
            variant="ghost-strong"
            size="icon-xs"
            aria-label="Wrap lines"
            aria-pressed={wrap}
            onClick={() => setWrap(!wrap)}
          >
            <Icon name="text-wrap" />
          </Button>
          <Button
            variant="ghost-strong"
            size="icon-xs"
            aria-label="Download"
            render={
              <a
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(code)}`}
                download="search.ts"
              />
            }
          >
            <Icon name="download" />
          </Button>
          <CodeBlockCopyButton />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent
        code={code}
        lang="ts"
        lineNumbers
        wrap={wrap}
        highlight={[5, 6, 7, 8, 9]}
      />
    </CodeBlock>
  );
}
