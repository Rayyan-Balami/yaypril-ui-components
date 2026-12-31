import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function FieldDisabledDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Field disabled>
        <FieldLabel>Invite link</FieldLabel>
        <Input name="invite-link" defaultValue="Locked by your admin" />
      </Field>
      <FieldSet disabled>
        <FieldLegend>Billing address</FieldLegend>
        <Field>
          <FieldLabel>Street address</FieldLabel>
          <Input name="billing-street" />
        </Field>
      </FieldSet>
    </div>
  );
}
