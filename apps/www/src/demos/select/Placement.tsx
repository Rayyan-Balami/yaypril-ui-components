import {
  Select,
  SelectArrow,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectPlacementDemo() {
  return (
    <div className="flex w-full flex-col gap-2 max-w-44">
      <Select placeholder="Opens above">
        <SelectTrigger aria-label="Plan">
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          side="top"
          align="center"
          sideOffset={10}
          alignItemWithTrigger={false}
        >
          <SelectArrow />
          <SelectList>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="team">Team</SelectItem>
          </SelectList>
        </SelectContent>
      </Select>
    </div>
  );
}
