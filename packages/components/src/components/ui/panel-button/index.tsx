import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/** A button that opens and closes a panel. Its icon shows a panel on that `side`. */
function PanelButton({
  side = "left",
  size = "icon",
  children,
  ...props
}: ComponentProps<typeof Button> & {
  /** Which edge the panel sits on. Defaults to "left". */
  side?: "left" | "right";
}) {
  return (
    <Button aria-label="Toggle panel" {...props} size={size}>
      {children ?? <Icon name={`panel-${side}`} />}
    </Button>
  );
}

export { PanelButton };
