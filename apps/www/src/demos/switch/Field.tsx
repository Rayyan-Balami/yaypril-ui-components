import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export function SwitchFieldDemo() {
  return (
    <Field invalid orientation="horizontal" className="w-full max-w-sm">
      <FieldContent>
        <FieldLabel>Find my device</FieldLabel>
        <FieldDescription>Needs location access.</FieldDescription>
        <FieldError match>Allow location access in Settings first.</FieldError>
      </FieldContent>
      <Switch name="find-device" />
    </Field>
  );
}
