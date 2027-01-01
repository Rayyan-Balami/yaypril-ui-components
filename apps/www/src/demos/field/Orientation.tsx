import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export function FieldOrientationDemo() {
  return (
    <FieldGroup className="mt-0 w-full max-w-lg">
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel>Display name</FieldLabel>
          <FieldDescription>Shown next to your posts.</FieldDescription>
        </FieldContent>
        <Input name="display-name" className="@md/field-group:max-w-56" />
      </Field>
      <FieldSeparator />
      <Field orientation="horizontal">
        <FieldLabel>Email me about replies</FieldLabel>
        <Switch name="replies" defaultChecked />
      </Field>
      <FieldSeparator>or</FieldSeparator>
      <Button variant="outline">Mute everything</Button>
    </FieldGroup>
  );
}
