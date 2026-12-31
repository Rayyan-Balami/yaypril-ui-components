import { Button } from "@/components/ui/button";

export function ButtonDisabledDemo() {
  return (
    <>
      <Button disabled>Disabled</Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
      <Button variant="outline" disabled focusableWhenDisabled>
        Disabled, still focusable
      </Button>
    </>
  );
}
