import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";

export function KbdInTextDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm">
        Press <Kbd>Enter</Kbd> or <Kbd>Space</Kbd> to use the focused control.
      </p>
      <Button variant="outline">
        Search<Kbd size="sm">/</Kbd>
      </Button>
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Kbd size="sm" className="text-muted-foreground">
          Esc
        </Kbd>{" "}
        to close
      </p>
    </div>
  );
}
