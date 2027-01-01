import { CopyButton } from "@/components/ui/copy-button";

export function CopyButtonDemo() {
  return (
    <>
      <code className="rounded-md bg-secondary px-1.5 py-0.5 font-mono text-sm">
        pnpm add @ui-sdk/react
      </code>
      <CopyButton value="pnpm add @ui-sdk/react" label="Copy command" />
    </>
  );
}
