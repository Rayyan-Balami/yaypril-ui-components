import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

export function CheckboxFieldDemo() {
  return (
    <Field invalid orientation="horizontal" className="w-fit">
      <Checkbox name="account-terms" />
      <FieldContent>
        <FieldLabel>I accept the terms</FieldLabel>
        <FieldDescription>Required to create an account.</FieldDescription>
        <FieldError match={true}>Accept the terms to continue.</FieldError>
      </FieldContent>
    </Field>
  );
}
