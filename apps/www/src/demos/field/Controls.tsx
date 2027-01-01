import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export function FieldControlsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Field>
        <FieldLabel>Feedback</FieldLabel>
        <Textarea name="field-feedback" />
        <FieldDescription>Only the product team can see this.</FieldDescription>
      </Field>
      <Field orientation="horizontal" className="gap-2">
        <Checkbox name="field-updates" />
        <FieldLabel>Send me product updates</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel>Two-factor authentication</FieldLabel>
          <FieldDescription>Ask for a code when you sign in.</FieldDescription>
        </FieldContent>
        <Switch name="field-mfa" />
      </Field>
    </div>
  );
}
