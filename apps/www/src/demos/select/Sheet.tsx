import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectSheetDemo() {
  return (
    <div className="flex w-full flex-col gap-2 max-w-xs">
      <Select placeholder="Choose a language" presentation="auto">
        <SelectTrigger aria-label="Language">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectList>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="ne">Nepali</SelectItem>
            <SelectItem value="ja">Japanese</SelectItem>
            <SelectItem value="de">German</SelectItem>
            <SelectItem value="es">Spanish</SelectItem>
          </SelectList>
        </SelectContent>
      </Select>
    </div>
  );
}
