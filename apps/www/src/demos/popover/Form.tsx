import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export function PopoverFormDemo() {
  return (
    <Popover modal>
      <PopoverTrigger>Rename</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Rename project</PopoverTitle>
        <Field>
          <FieldLabel>Project name</FieldLabel>
          <Input name="popover-project-name" defaultValue="yaypril-ui" />
        </Field>
        <div className="flex gap-2">
          <PopoverClose variant="default">Save</PopoverClose>
          <PopoverClose>Cancel</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}
