import { InputClear } from "@/components/ui/input";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";

export function InputClearDemo() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput
        type="search"
        aria-label="Search people"
        defaultValue="Hollis Grant"
      />
      <InputClear aria-label="Clear search" />
    </InputGroup>
  );
}
