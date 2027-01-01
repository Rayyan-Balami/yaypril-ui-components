import { CopyButton } from "@/components/ui/copy-button";

export function CopyButtonVariantsDemo() {
  return (
    <>
      <CopyButton value="yaypril" label="Copy name, ghost" />
      <CopyButton
        value="yaypril"
        label="Copy name, outline"
        variant="outline"
        size="icon-sm"
      />
      <CopyButton
        value="yaypril"
        label="Copy name, secondary"
        variant="secondary"
        size="icon"
      />
      <CopyButton
        value="yaypril"
        label="Copy name, default"
        variant="default"
        size="icon-lg"
      />
    </>
  );
}
