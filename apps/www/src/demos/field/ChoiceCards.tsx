import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const plans = [
  ["hobby", "Hobby", "Free for your own projects."],
  ["pro", "Pro", "More room for a growing team."],
] as const;

export function FieldChoiceCardsDemo() {
  return (
    <RadioGroup
      name="field-plan"
      defaultValue="hobby"
      aria-label="Plan"
      className="w-full max-w-sm"
    >
      {plans.map(([value, title, text]) => (
        <FieldLabel key={value}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>{title}</FieldTitle>
              <FieldDescription>{text}</FieldDescription>
            </FieldContent>
            <RadioGroupItem value={value} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  );
}
