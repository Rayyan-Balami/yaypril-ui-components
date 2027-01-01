import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectList,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectGroupsDemo() {
  return (
    <div className="flex w-full flex-col gap-2 max-w-xs">
      <Select name="font" defaultValue="geist">
        <SelectTrigger aria-label="Font">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectList>
            <SelectGroup>
              <SelectGroupLabel>Sans serif</SelectGroupLabel>
              <SelectItem value="geist">Geist</SelectItem>
              <SelectItem value="inter">Inter</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Monospace</SelectGroupLabel>
              <SelectItem value="geist-mono">Geist Mono</SelectItem>
              <SelectItem value="jetbrains-mono">JetBrains Mono</SelectItem>
            </SelectGroup>
          </SelectList>
        </SelectContent>
      </Select>
    </div>
  );
}
