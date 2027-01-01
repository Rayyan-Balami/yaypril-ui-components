import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextareaStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field invalid>
        <FieldLabel>Review</FieldLabel>
        <Textarea name="review" defaultValue="Great." />
        <FieldError match>Write at least 20 characters.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Terms</FieldLabel>
        <Textarea
          name="terms-text"
          defaultValue="You agree to the terms of service."
          readOnly
        />
      </Field>
      <Field disabled>
        <FieldLabel>Closed thread</FieldLabel>
        <Textarea
          name="closed"
          defaultValue="Replies are closed for this thread."
          disabled
        />
      </Field>
    </div>
  );
}
