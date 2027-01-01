import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

export function InputGroupStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field invalid>
        <FieldLabel>Domain</FieldLabel>
        <InputGroup>
          <InputGroupInput defaultValue="not a domain" />
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldError match>Enter a domain without spaces.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Profile URL</FieldLabel>
        <InputGroup>
          <InputGroupInput defaultValue="hollis" readOnly />
          <InputGroupAddon>
            <InputGroupText>example.com/</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field disabled>
        <FieldLabel>Subdomain</FieldLabel>
        <InputGroup>
          <InputGroupInput defaultValue="acme" disabled />
          <InputGroupAddon align="inline-end">
            <InputGroupText>.example.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
}
