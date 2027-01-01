import { forwardRef, type InputHTMLAttributes } from "react";

export interface OolaDateTimeLocalProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  invalid?: boolean;
}

export const OolaDateTimeLocal = forwardRef<HTMLInputElement, OolaDateTimeLocalProps>(
  function OolaDateTimeLocal({ className = "", invalid = false, ...props }, ref) {
    return (
      <input
        {...props}
        ref={ref}
        type="datetime-local"
        className={`oola-input oola-datetime-local ${className}`.trim()}
        aria-invalid={invalid || props["aria-invalid"] || undefined}
      />
    );
  },
);
