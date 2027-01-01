import {
  OtpInput,
  OtpInputGroup,
  OtpInputSlot,
} from "@/components/ui/otp-input";

export function OtpInputSizesDemo() {
  return (
    <div className="flex flex-col gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <OtpInput
          key={size}
          size={size}
          maxLength={4}
          autoComplete="off"
          defaultValue="2468"
          aria-label={`Code, ${size}`}
        >
          <OtpInputGroup>
            <OtpInputSlot index={0} />
            <OtpInputSlot index={1} />
            <OtpInputSlot index={2} />
            <OtpInputSlot index={3} />
          </OtpInputGroup>
        </OtpInput>
      ))}
    </div>
  );
}
