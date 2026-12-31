import { forwardRef, type InputHTMLAttributes } from "react";

export interface OolaInputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const OolaInput = forwardRef<HTMLInputElement, OolaInputProps>(
  function OolaInput({ className = "", invalid = false, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={`oola-input ${className}`.trim()}
        {...props}
        aria-invalid={invalid || props["aria-invalid"] || undefined}
      />
    );
  },
);
