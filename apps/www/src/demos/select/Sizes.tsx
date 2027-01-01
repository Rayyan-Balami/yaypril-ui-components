import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectSizesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <Select key={size} defaultValue={size}>
          <SelectTrigger size={size} aria-label={`Size ${size}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectList>
              <SelectItem value={size}>{size}</SelectItem>
            </SelectList>
          </SelectContent>
        </Select>
      ))}
    </div>
  );
}
