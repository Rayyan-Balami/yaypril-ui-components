import { CopyButton } from "@/components/ui/copy-button";

export function CopyButtonDemo() {
  return (
    <>
      <code className="font-mono text-sm">pnpm add @ui-sdk/react</code>
      <CopyButton value="pnpm add @ui-sdk/react" label="Copy command" />
    </>
  );
}
