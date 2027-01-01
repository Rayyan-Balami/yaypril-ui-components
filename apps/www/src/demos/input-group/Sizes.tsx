import { Icon } from "@/components/ui/icon";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export function InputGroupSizesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <InputGroup key={size} size={size}>
          <InputGroupInput
            aria-label={`Search, size ${size}`}
            placeholder={size}
          />
          <InputGroupAddon>
            <Icon name="search" />
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  );
}
