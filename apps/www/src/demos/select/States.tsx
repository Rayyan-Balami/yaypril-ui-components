import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Field invalid>
        <FieldLabel>Invalid</FieldLabel>
        <Select placeholder="Choose a plan">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectList>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectList>
          </SelectContent>
        </Select>
        <FieldError match>Pick a plan to continue.</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Disabled</FieldLabel>
        <Select defaultValue="yearly" disabled>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectList>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectList>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
