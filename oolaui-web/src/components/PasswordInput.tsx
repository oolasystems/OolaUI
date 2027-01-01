import { OolaPasswordInput } from "./controls/text/oola-password-input";

interface PasswordInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: "current-password" | "new-password";
  disabled?: boolean;
}

/** @deprecated Use OolaPasswordInput from the component library. */
export function PasswordInput(props: PasswordInputProps) {
  return (
    <OolaPasswordInput
      id={props.id}
      label={props.label}
      value={props.value}
      onChange={(event) => props.onChange(event.target.value)}
      autoComplete={props.autoComplete}
      disabled={props.disabled}
      required
    />
  );
}
