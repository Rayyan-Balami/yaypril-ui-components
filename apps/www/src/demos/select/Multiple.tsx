import { Icon } from "@/components/ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectSelectAll,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectMultipleDemo() {
  return (
    <div className="flex w-full flex-col gap-2 max-w-xs">
      <Select
        name="region"
        multiple
        defaultValue={["us", "europe"]}
        placeholder="Choose regions"
      >
        <SelectTrigger aria-label="Regions">
          <SelectValue maxLabels={2} />
        </SelectTrigger>
        <SelectContent>
          <SelectList>
            <SelectSelectAll className="justify-between gap-3">
              Select all
              <Icon name="check" className="not-in-data-checked:invisible" />
            </SelectSelectAll>
            <SelectSeparator />
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="europe">Europe</SelectItem>
            <SelectItem value="asia">Asia Pacific</SelectItem>
            <SelectItem value="africa">Africa</SelectItem>
          </SelectList>
        </SelectContent>
      </Select>
    </div>
  );
}
