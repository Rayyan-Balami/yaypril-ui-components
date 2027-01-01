import { Field, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

export function InputGroupInlineDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>Email</FieldLabel>
        <InputGroup>
          <InputGroupInput type="email" placeholder="you@example.com" />
          <InputGroupAddon align="inline-end">
            <Icon name="check" />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>Amount</FieldLabel>
        <InputGroup>
          <InputGroupInput inputMode="decimal" placeholder="0.00" />
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>Command</FieldLabel>
        <InputGroup>
          <InputGroupInput placeholder="Search..." />
          <InputGroupAddon>
            <Icon name="search" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd size="sm">⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
}
