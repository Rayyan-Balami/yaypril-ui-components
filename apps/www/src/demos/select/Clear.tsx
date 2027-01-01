import {
  Select,
  SelectClear,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectClearDemo() {
  return (
    <div className="flex w-full flex-col gap-2 max-w-xs">
      <Select name="assignee" defaultValue="ines" placeholder="Unassigned">
        <div className="flex items-center gap-2">
          <SelectTrigger aria-label="Assignee">
            <SelectValue />
          </SelectTrigger>
          <SelectClear />
        </div>
        <SelectContent>
          <SelectList>
            <SelectItem value="hollis">Hollis Grant</SelectItem>
            <SelectItem value="ines">Ines Moreau</SelectItem>
            <SelectItem value="kofi">Kofi Mensah</SelectItem>
          </SelectList>
        </SelectContent>
      </Select>
    </div>
  );
}
