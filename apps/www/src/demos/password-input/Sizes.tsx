import {
  PasswordInput,
  PasswordInputToggle,
} from "@/components/ui/password-input";

export function PasswordInputSizesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <PasswordInput
          key={size}
          size={size}
          aria-label={`Password, ${size}`}
          placeholder={size}
          autoComplete="off"
        >
          <PasswordInputToggle />
        </PasswordInput>
      ))}
    </div>
  );
}
