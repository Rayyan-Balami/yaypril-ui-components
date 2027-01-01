import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";

export function ButtonGroupTextDemo() {
  return (
    <ButtonGroup aria-label="Website" className="w-full max-w-sm">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input
        aria-label="Website address"
        placeholder="example.com"
        className="min-w-0 flex-1"
      />
      <Button variant="outline">Visit</Button>
    </ButtonGroup>
  );
}
