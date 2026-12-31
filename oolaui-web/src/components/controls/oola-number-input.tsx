import { forwardRef, type InputHTMLAttributes } from "react";

export interface OolaNumberInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  invalid?: boolean;
  size?: "sm" | "md" | "lg";
}

export const OolaNumberInput = forwardRef<HTMLInputElement, OolaNumberInputProps>(
  function OolaNumberInput(
    { invalid = false, size = "md", className = "", ...props },
    ref,
  ) {
    return (
      <input
        {...props}
        ref={ref}
        type="number"
        aria-invalid={invalid || props["aria-invalid"] || undefined}
        className={`oola-number-input oola-number-input--${size} ${className}`.trim()}
      />
    );
  },
);
