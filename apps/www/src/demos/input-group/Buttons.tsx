import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { InputClear } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

export function InputGroupButtonsDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Website</FieldLabel>
      <InputGroup>
        <InputGroupInput placeholder="example.com" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputClear aria-label="Clear website" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Save website">
            <Icon name="check" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
