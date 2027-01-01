import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupSeparator,
} from "@/components/ui/input-group";

export function InputGroupSeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InputGroup>
        <InputGroupInput aria-label="Minimum price" placeholder="Min" />
        <InputGroupSeparator>to</InputGroupSeparator>
        <InputGroupInput aria-label="Maximum price" placeholder="Max" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Coupon code" placeholder="Coupon code" />
        <InputGroupSeparator />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Apply</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
