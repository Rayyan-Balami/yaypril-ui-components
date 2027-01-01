"use client";

import { useState } from "react";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  OtpInput,
  OtpInputGroup,
  OtpInputSlot,
} from "@/components/ui/otp-input";

export function OtpInputCompleteDemo() {
  const [state, setState] = useState<"right" | "wrong">();

  return (
    <Field invalid={state === "wrong"} className="w-fit">
      <FieldLabel>Verification code</FieldLabel>
      <OtpInput
        name="check"
        onValueChange={() => setState(undefined)}
        // Every slot is full: ask your server here.
        onValueCommit={(code) =>
          setState(code === "123456" ? "right" : "wrong")
        }
      >
        <OtpInputGroup>
          <OtpInputSlot index={0} />
          <OtpInputSlot index={1} />
          <OtpInputSlot index={2} />
          <OtpInputSlot index={3} />
          <OtpInputSlot index={4} />
          <OtpInputSlot index={5} />
        </OtpInputGroup>
      </OtpInput>
      <FieldError>That code is wrong. Try 123456.</FieldError>
      <FieldDescription>
        {state === "right"
          ? "That is the one. You are in."
          : "The code is 123456."}
      </FieldDescription>
    </Field>
  );
}
