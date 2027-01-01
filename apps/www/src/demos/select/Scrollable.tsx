import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectScrollDownArrow,
  SelectScrollUpArrow,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectScrollableDemo() {
  return (
    <div className="flex w-full flex-col gap-2 max-w-xs">
      <Select name="hour" placeholder="Choose a time">
        <SelectTrigger aria-label="Time">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectList className="max-h-56">
            <SelectScrollUpArrow />
            {Array.from({ length: 24 }, (_, hour) => {
              const time = `${String(hour).padStart(2, "0")}:00`;
              return (
                <SelectItem key={time} value={time}>
                  {time}
                </SelectItem>
              );
            })}
            <SelectScrollDownArrow />
          </SelectList>
        </SelectContent>
      </Select>
    </div>
  );
}
