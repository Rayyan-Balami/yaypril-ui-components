import {
  PasswordInputControl,
  PasswordInput as PasswordInputPrimitive,
  PasswordInputToggle as PasswordInputTogglePrimitive,
} from "@ui-sdk/react/password-input";
import type { ComponentProps, ReactNode } from "react";
import { type FieldSize, fieldSizeClass } from "@/components/ui/field/variants";
import { Icon } from "@/components/ui/icon";
import { inputGroupControlClass } from "@/components/ui/input-group/variants";
import { cn } from "@/lib/ui/utils";
import {
  passwordInputClass,
  passwordInputHideClass,
  passwordInputShowClass,
  passwordInputToggleClass,
} from "./variants";

type PasswordInputProps = Omit<
  ComponentProps<typeof PasswordInputControl>,
  "className" | "size"
> &
  Pick<
    ComponentProps<typeof PasswordInputPrimitive>,
    | "value"
    | "defaultValue"
    | "onValueChange"
    | "visible"
    | "defaultVisible"
    | "onVisibleChange"
    | "autoComplete"
    | "name"
    | "form"
    | "required"
    | "disabled"
    | "readOnly"
    | "controller"
    | "debug"
  > & {
    /** Classes for the box. Every other attribute goes on the input. */
    className?: string;
    /** What sits after the input, such as a `PasswordInputToggle`. */
    children?: ReactNode;
    /** Height and padding of the field. Defaults to "default". */
    size?: FieldSize;
  };

/** A password. What you put inside sits after the input. */
function PasswordInput({
  value,
  defaultValue,
  onValueChange,
  visible,
  defaultVisible,
  onVisibleChange,
  autoComplete,
  name,
  form,
  required,
  disabled,
  readOnly,
  controller,
  debug,
  size = "default",
  className,
  children,
  ...props
}: PasswordInputProps) {
  return (
    <PasswordInputPrimitive
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      visible={visible}
      defaultVisible={defaultVisible}
      onVisibleChange={onVisibleChange}
      autoComplete={autoComplete}
      name={name}
      form={form}
      required={required}
      disabled={disabled}
      readOnly={readOnly}
      controller={controller}
      debug={debug}
      data-size={size}
      className={cn(
        passwordInputClass,
        fieldSizeClass[size],
        "pe-1",
        className,
      )}
    >
      <PasswordInputControl {...props} className={inputGroupControlClass} />
      {children}
    </PasswordInputPrimitive>
  );
}

/** Shows and hides the password. Its name stays the same: screen readers hear whether it is pressed. */
function PasswordInputToggle({
  className,
  children,
  ...props
}: ComponentProps<typeof PasswordInputTogglePrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <PasswordInputTogglePrimitive
      aria-label="Show password"
      {...props}
      className={cn(passwordInputToggleClass, className)}
    >
      {children ?? (
        <>
          <Icon name="eye" className={passwordInputShowClass} />
          <Icon name="eye-off" className={passwordInputHideClass} />
        </>
      )}
    </PasswordInputTogglePrimitive>
  );
}

export { PasswordInput, PasswordInputToggle };
