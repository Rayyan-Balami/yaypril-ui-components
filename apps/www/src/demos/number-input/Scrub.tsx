import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@/components/ui/number-input";

const fields = [
  ["X", "Horizontal position", 120],
  ["Y", "Vertical position", 48],
  ["W", "Width", 320],
  ["H", "Height", 240],
] as const;

export function NumberInputScrubDemo() {
  return (
    <div className="grid w-full max-w-xs grid-cols-2 gap-3">
      {fields.map(([letter, label, value]) => (
        <NumberInput key={letter} defaultValue={value} min={0}>
          <NumberInputGroup>
            <NumberInputScrubArea
              pixelsPerStep={1}
              className="h-full self-center ps-3 text-muted-foreground"
            >
              <span aria-hidden="true">{letter}</span>
              <NumberInputScrubAreaCursor />
            </NumberInputScrubArea>
            <NumberInputControl aria-label={label} />
          </NumberInputGroup>
        </NumberInput>
      ))}
    </div>
  );
}
