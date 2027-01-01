import { CopyButton } from "@/components/ui/copy-button";
import { Icon } from "@/components/ui/icon";

export function CopyButtonWithTextDemo() {
  return (
    <CopyButton value="https://example.com/invite" variant="outline" size="sm">
      <Icon name="copy" className="in-data-copied:hidden" />
      <Icon name="check" className="hidden in-data-copied:block" />
      Copy link
    </CopyButton>
  );
}
