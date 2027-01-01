import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/components/ui/number-input";

export function NumberInputSizesDemo() {
  return (
    <div className="flex w-36 flex-col gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <NumberInput key={size} defaultValue={1}>
          <NumberInputGroup size={size}>
            <NumberInputDecrement />
            <NumberInputControl aria-label={`Quantity, ${size}`} />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      ))}
    </div>
  );
}
