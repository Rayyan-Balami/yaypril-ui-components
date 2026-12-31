import { PanelButton } from "@/components/ui/panel-button";

export function PanelButtonDemo() {
  return (
    <>
      <PanelButton variant="outline" aria-label="Toggle left panel" />
      <PanelButton
        variant="outline"
        side="right"
        aria-label="Toggle right panel"
      />
    </>
  );
}
